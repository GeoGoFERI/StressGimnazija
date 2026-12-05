import {
	parseChatResult,
	parseFeedbackResult,
	type ChatRequest,
	type ChatResponse,
	type FeedbackRequest,
	type FeedbackResponse,
} from "../models/ai";

export class AiError extends Error {
	status: number;
	constructor(message: string, status = 0) {
		super(message);
		this.status = status;
	}
}

async function post(path: string, body: unknown): Promise<unknown> {
	let response: Response;
	try {
		response = await fetch(`${import.meta.env.BASE_URL}api/ai/${path}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body),
		});
	} catch {
		throw new AiError(
			"Povezava s strežnikom ni uspela. Je razvojni strežnik zagnan?",
		);
	}
	const data: unknown = await response.json().catch(() => null);
	if (!response.ok) {
		const message =
			data &&
			typeof data === "object" &&
			"error" in data &&
			typeof data.error === "string"
				? data.error
				: "AI trenutno ni dosegljiv.";
		throw new AiError(message, response.status);
	}
	return data;
}

export async function getWritingFeedback(
	request: FeedbackRequest,
): Promise<FeedbackResponse> {
	const data = await post("feedback", request);
	const result = parseFeedbackResult(data, request.text);
	if (!result || typeof (data as { mock?: unknown }).mock !== "boolean") {
		throw new AiError("AI odgovor ni veljaven.", 502);
	}
	return { mock: (data as { mock: boolean }).mock, ...result };
}

export async function sendChatTurn(
	request: ChatRequest,
): Promise<ChatResponse> {
	const data = await post("chat", request);
	const result = parseChatResult(data);
	if (!result || typeof (data as { mock?: unknown }).mock !== "boolean") {
		throw new AiError("AI odgovor ni veljaven.", 502);
	}
	return { mock: (data as { mock: boolean }).mock, ...result };
}
