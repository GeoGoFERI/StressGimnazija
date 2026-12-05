import { JSON_REMINDER } from "./prompts.ts";

export interface AiConfig {
	baseUrl: string;
	model: string;
	apiKey: string;
}

export interface ProviderMessage {
	role: "system" | "user" | "assistant";
	content: string;
}

export class ProviderError extends Error {
	status: number;
	constructor(status: number, message: string) {
		super(message);
		this.status = status;
	}
}

type FetchLike = typeof fetch;

async function complete(
	config: AiConfig,
	messages: ProviderMessage[],
	fetchImpl: FetchLike,
	withTemperature: boolean,
): Promise<string> {
	const response = await fetchImpl(
		`${config.baseUrl.replace(/\/$/, "")}/chat/completions`,
		{
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${config.apiKey}`,
			},
			body: JSON.stringify({
				model: config.model,
				messages,
				response_format: { type: "json_object" },
				...(withTemperature ? { temperature: 0.3 } : {}),
			}),
			signal: AbortSignal.timeout(60_000),
		},
	);
	if (!response.ok) {
		const detail = await response.text().catch(() => "");
		// nekateri ponudniki ne sprejmejo temperature
		if (
			response.status === 400 &&
			withTemperature &&
			/temperature/i.test(detail)
		) {
			return complete(config, messages, fetchImpl, false);
		}
		if (response.status === 429)
			throw new ProviderError(429, "rate-limited");
		if (response.status === 401 || response.status === 403) {
			throw new ProviderError(502, "auth-failed");
		}
		throw new ProviderError(502, `provider-${response.status}`);
	}
	const data = (await response.json()) as {
		choices?: { message?: { content?: unknown } }[];
	};
	const content = data.choices?.[0]?.message?.content;
	if (typeof content !== "string")
		throw new ProviderError(502, "empty-response");
	return content;
}

function parseJson(content: string): unknown {
	try {
		return JSON.parse(content);
	} catch {
		// včasih model doda besedilo okoli JSON-a
		const start = content.indexOf("{");
		const end = content.lastIndexOf("}");
		if (start >= 0 && end > start) {
			try {
				return JSON.parse(content.slice(start, end + 1));
			} catch {
				return undefined;
			}
		}
		return undefined;
	}
}

// Pokliče model; ob neveljavnem odgovoru enkrat ponovi z opomnikom
export async function requestJson<T>(
	config: AiConfig,
	messages: ProviderMessage[],
	validate: (value: unknown) => T | null,
	fetchImpl: FetchLike = fetch,
): Promise<T> {
	const first = await complete(config, messages, fetchImpl, true);
	const firstResult = validate(parseJson(first));
	if (firstResult) return firstResult;
	const retry = await complete(
		config,
		[
			...messages,
			{ role: "assistant", content: first },
			{ role: "user", content: JSON_REMINDER },
		],
		fetchImpl,
		true,
	);
	const retryResult = validate(parseJson(retry));
	if (retryResult) return retryResult;
	throw new ProviderError(502, "invalid-json");
}
