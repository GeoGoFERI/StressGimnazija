import { chatScenariosById } from "../../src/data/chat-scenarios.ts";
import {
	MAX_CHAT_STUDENT_TURNS,
	parseChatRequest,
	parseChatResult,
	parseFeedbackRequest,
	parseFeedbackResult,
	type ChatResponse,
	type FeedbackResponse,
} from "../../src/models/ai.ts";
import { mockChat, mockFeedback } from "./mock.ts";
import {
	chatStatusNote,
	chatSystemPrompt,
	feedbackSystemPrompt,
	feedbackUserMessage,
	wrapStudentText,
} from "./prompts.ts";
import {
	ProviderError,
	requestJson,
	type AiConfig,
	type ProviderMessage,
} from "./provider.ts";

export interface HandlerResult {
	status: number;
	body: unknown;
}

export interface HandlerDeps {
	config: AiConfig | null; // null = način brez ključa (mock)
	fetchImpl?: typeof fetch;
}

const INVALID_AI = "AI odgovor ni veljaven.";

function providerError(error: unknown): HandlerResult {
	if (error instanceof ProviderError && error.status === 429) {
		return {
			status: 429,
			body: {
				error: "AI je trenutno preobremenjen. Poskusi čez minuto.",
			},
		};
	}
	if (error instanceof ProviderError && error.message === "auth-failed") {
		return {
			status: 502,
			body: { error: "Povezava z AI ni uspela (preveri ključ)." },
		};
	}
	return { status: 502, body: { error: INVALID_AI } };
}

export async function handleFeedback(
	body: unknown,
	deps: HandlerDeps,
): Promise<HandlerResult> {
	const check = parseFeedbackRequest(body);
	if (!check.ok) return { status: 400, body: { error: check.error } };
	const request = check.value;
	if (!deps.config) {
		const response: FeedbackResponse = {
			mock: true,
			...mockFeedback(request),
		};
		return { status: 200, body: response };
	}
	try {
		const result = await requestJson(
			deps.config,
			[
				{ role: "system", content: feedbackSystemPrompt(request) },
				{ role: "user", content: feedbackUserMessage(request) },
			],
			(value) => parseFeedbackResult(value, request.text),
			deps.fetchImpl,
		);
		const response: FeedbackResponse = { mock: false, ...result };
		return { status: 200, body: response };
	} catch (error) {
		return providerError(error);
	}
}

export async function handleChat(
	body: unknown,
	deps: HandlerDeps,
): Promise<HandlerResult> {
	const check = parseChatRequest(body);
	if (!check.ok) return { status: 400, body: { error: check.error } };
	const request = check.value;
	const scenario = chatScenariosById.get(request.scenarioId);
	if (!scenario) return { status: 400, body: { error: "Neznan scenarij." } };
	const studentTurns = request.messages.filter(
		(message) => message.role === "user",
	).length;
	const mustEnd =
		Boolean(request.finish) || studentTurns >= MAX_CHAT_STUDENT_TURNS;
	if (!deps.config) {
		const response: ChatResponse = {
			mock: true,
			...mockChat(scenario, studentTurns, Boolean(request.finish)),
		};
		return { status: 200, body: response };
	}
	const messages: ProviderMessage[] = [
		{ role: "system", content: chatSystemPrompt(scenario) },
		{ role: "assistant", content: scenario.openingLine },
		...request.messages.map((message) =>
			message.role === "user"
				? {
						role: "user" as const,
						content: wrapStudentText(message.content),
					}
				: { role: "assistant" as const, content: message.content },
		),
		{ role: "system", content: chatStatusNote(studentTurns, mustEnd) },
	];
	try {
		const result = await requestJson(
			deps.config,
			messages,
			(value) => {
				const parsed = parseChatResult(value);
				return parsed && (!mustEnd || parsed.done) ? parsed : null;
			},
			deps.fetchImpl,
		);
		const response: ChatResponse = { mock: false, ...result };
		return { status: 200, body: response };
	} catch (error) {
		return providerError(error);
	}
}

export type Route = (
	body: unknown,
	deps: HandlerDeps,
) => Promise<HandlerResult>;

export const ROUTES: Record<string, Route> = {
	"/api/ai/feedback": handleFeedback,
	"/api/ai/chat": handleChat,
};
