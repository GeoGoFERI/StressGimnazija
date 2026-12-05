import {
	parseFeedbackRequest,
	parseFeedbackResult,
	type FeedbackResponse,
} from "../../src/models/ai.ts";
import { mockFeedback } from "./mock.ts";
import { feedbackSystemPrompt, feedbackUserMessage } from "./prompts.ts";
import { ProviderError, requestJson, type AiConfig } from "./provider.ts";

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

export type Route = (
	body: unknown,
	deps: HandlerDeps,
) => Promise<HandlerResult>;

export const ROUTES: Record<string, Route> = {
	"/api/ai/feedback": handleFeedback,
};

export { providerError };
