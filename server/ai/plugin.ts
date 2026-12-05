import type { IncomingMessage, ServerResponse } from "node:http";
import { loadEnv, type Connect, type Plugin } from "vite";
import { ROUTES, type HandlerDeps } from "./handler.ts";
import type { AiConfig } from "./provider.ts";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 60_000;

export function readAiConfig(env: Record<string, string>): AiConfig | null {
	const apiKey = env.AI_API_KEY?.trim();
	if (!apiKey) return null;
	return {
		apiKey,
		baseUrl: env.AI_BASE_URL?.trim() || "https://api.groq.com/openai/v1",
		model: env.AI_MODEL?.trim() || "openai/gpt-oss-120b",
	};
}

// Preprosta omejitev: največ 20 zahtev na minuto za ta proces
export function createRateLimiter(
	limit = RATE_LIMIT,
	windowMs = RATE_WINDOW_MS,
) {
	const hits: number[] = [];
	return (now = Date.now()) => {
		while (hits.length && hits[0] <= now - windowMs) hits.shift();
		if (hits.length >= limit) return false;
		hits.push(now);
		return true;
	};
}

function send(response: ServerResponse, status: number, body: unknown) {
	response.statusCode = status;
	response.setHeader("Content-Type", "application/json; charset=utf-8");
	response.setHeader("Cache-Control", "no-store");
	response.end(JSON.stringify(body));
}

function readBody(request: IncomingMessage): Promise<string | null> {
	return new Promise((resolve, reject) => {
		let size = 0;
		const chunks: Buffer[] = [];
		let tooLarge = false;
		request.on("data", (chunk: Buffer) => {
			size += chunk.length;
			if (size > MAX_BODY_BYTES) tooLarge = true;
			else chunks.push(chunk);
		});
		request.on("end", () =>
			resolve(tooLarge ? null : Buffer.concat(chunks).toString("utf8")),
		);
		request.on("error", reject);
	});
}

export function createAiMiddleware(
	deps: HandlerDeps,
): Connect.NextHandleFunction {
	const allow = createRateLimiter();
	return (request, response, next) => {
		const path = (request.url ?? "").split("?")[0];
		if (!path.startsWith("/api/ai/")) return next();
		const route = ROUTES[path];
		if (!route) return send(response, 404, { error: "Ni takšne poti." });
		if (request.method !== "POST") {
			response.setHeader("Allow", "POST");
			return send(response, 405, { error: "Dovoljen je samo POST." });
		}
		if (!allow())
			return send(response, 429, {
				error: "Preveč zahtev. Poskusi čez minuto.",
			});
		// telesa zahtev nikoli ne zapisujemo v dnevnik
		void readBody(request)
			.then(async (raw) => {
				if (raw === null)
					return send(response, 413, {
						error: "Besedilo je predolgo.",
					});
				let body: unknown;
				try {
					body = JSON.parse(raw);
				} catch {
					return send(response, 400, { error: "Neveljaven JSON." });
				}
				const result = await route(body, deps);
				send(response, result.status, result.body);
			})
			.catch(() =>
				send(response, 500, { error: "Napaka na strežniku." }),
			);
	};
}

// Vite vtičnik: /api/ai/* v razvojnem strežniku in v predogledu
export function aiPlugin(): Plugin {
	let deps: HandlerDeps = { config: null };
	return {
		name: "stress-ai",
		configResolved(config) {
			deps = {
				config: readAiConfig(loadEnv(config.mode, config.root, "")),
			};
		},
		configureServer(server) {
			server.middlewares.use(createAiMiddleware(deps));
		},
		configurePreviewServer(server) {
			server.middlewares.use(createAiMiddleware(deps));
		},
	};
}
