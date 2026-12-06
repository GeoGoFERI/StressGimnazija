// Tipi in preverjanje odgovorov za AI pisni trener in klepet.
// Datoteka nima uvozov, ker jo uporablja tudi strežniški vtičnik (server/ai).

export type AiGenre =
	| "formalEmail"
	| "informalEmail"
	| "opinionEssay"
	| "article"
	| "report"
	| "review";

export const AI_GENRES: readonly AiGenre[] = [
	"formalEmail",
	"informalEmail",
	"opinionEssay",
	"article",
	"report",
	"review",
];

export type AiLevel = "B1" | "B2" | "C1";

export interface FeedbackRequest {
	taskId: string;
	genre: AiGenre;
	promptSl: string;
	text: string;
	minWords?: number;
	maxWords?: number;
}

export interface Correction {
	original: string;
	suggestion: string;
	explanationSl: string;
}

export interface FeedbackBands {
	content: number;
	organisation: number;
	vocabulary: number;
	accuracy: number;
}

// Kar vrne model (brez oznake mock)
export interface FeedbackResult {
	bands: FeedbackBands;
	level: AiLevel;
	strengthsSl: string[];
	corrections: Correction[];
	nextStepSl: string;
	modelAnswer?: string;
}

export interface FeedbackResponse extends FeedbackResult {
	mock: boolean;
}

export interface ChatMessage {
	role: "user" | "assistant";
	content: string;
}

export interface ChatRequest {
	scenarioId: string;
	messages: ChatMessage[];
	// dijak je pogovor končal sam; model naj ga zaključi
	finish?: boolean;
}

export type ChatRegister = "formal" | "neutral" | "informal";

export interface ChatScenario {
	id: string;
	missionId: string;
	titleSl: string;
	aiRoleSl: string; // koga igra AI
	studentRoleSl: string; // kdo si ti
	goalSl: string;
	register: ChatRegister;
	registerHintSl: string;
	openingLine: string;
	// za model: kdo je, kaj ve in kdaj je cilj dosežen
	persona: string;
	goalCriteria: string;
	mockReplies: string[];
}

export interface ChatFeedback {
	registerSl: string;
	strategiesSl: string;
	tipSl: string;
}

export interface ChatResult {
	reply: string;
	done: boolean;
	goalMet?: boolean;
	feedbackSl?: ChatFeedback;
}

export interface ChatResponse extends ChatResult {
	mock: boolean;
}

export const MIN_FEEDBACK_WORDS = 30;
export const MAX_FEEDBACK_WORDS = 450;
export const MAX_CHAT_MESSAGES = 24;
export const MAX_CHAT_STUDENT_TURNS = 10;

export function countWords(text: string): number {
	return text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word))
		.length;
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isText(value: unknown, max = 2000): value is string {
	return (
		typeof value === "string" && value.trim() !== "" && value.length <= max
	);
}

function isBand(value: unknown): value is number {
	return (
		Number.isInteger(value) &&
		(value as number) >= 1 &&
		(value as number) <= 5
	);
}

export function isLevel(value: unknown): value is AiLevel {
	return value === "B1" || value === "B2" || value === "C1";
}

// Preveri odgovor modela. Popravke, katerih izvirnika ni v besedilu, izpusti,
// da jih lahko prikažemo neposredno v besedilu.
export function parseFeedbackResult(
	value: unknown,
	studentText: string,
): FeedbackResult | null {
	if (!isRecord(value) || !isRecord(value.bands)) return null;
	const bands = value.bands;
	if (
		!isBand(bands.content) ||
		!isBand(bands.organisation) ||
		!isBand(bands.vocabulary) ||
		!isBand(bands.accuracy) ||
		!isLevel(value.level) ||
		!Array.isArray(value.strengthsSl) ||
		!value.strengthsSl.every((item) => isText(item, 400)) ||
		!Array.isArray(value.corrections) ||
		!isText(value.nextStepSl, 600) ||
		(value.modelAnswer !== undefined &&
			value.modelAnswer !== null &&
			!isText(value.modelAnswer, 4000))
	) {
		return null;
	}
	const corrections: Correction[] = [];
	for (const item of value.corrections) {
		if (
			!isRecord(item) ||
			!isText(item.original, 300) ||
			typeof item.suggestion !== "string" ||
			item.suggestion.length > 300 ||
			!isText(item.explanationSl, 400)
		) {
			return null;
		}
		if (studentText.includes(item.original)) {
			corrections.push({
				original: item.original,
				suggestion: item.suggestion,
				explanationSl: item.explanationSl,
			});
		}
	}
	return {
		bands: {
			content: bands.content,
			organisation: bands.organisation,
			vocabulary: bands.vocabulary,
			accuracy: bands.accuracy,
		},
		level: value.level,
		strengthsSl: (value.strengthsSl as string[]).slice(0, 3),
		corrections: corrections.slice(0, 8),
		nextStepSl: value.nextStepSl,
		...(typeof value.modelAnswer === "string" && value.modelAnswer.trim()
			? { modelAnswer: value.modelAnswer }
			: {}),
	};
}

export function parseChatResult(value: unknown): ChatResult | null {
	if (
		!isRecord(value) ||
		!isText(value.reply, 1500) ||
		typeof value.done !== "boolean"
	) {
		return null;
	}
	if (value.feedbackSl !== undefined && value.feedbackSl !== null) {
		const feedback = value.feedbackSl;
		if (
			!isRecord(feedback) ||
			!isText(feedback.registerSl, 600) ||
			!isText(feedback.strategiesSl, 600) ||
			!isText(feedback.tipSl, 600)
		) {
			return null;
		}
		return {
			reply: value.reply,
			done: value.done,
			...(typeof value.goalMet === "boolean"
				? { goalMet: value.goalMet }
				: {}),
			feedbackSl: {
				registerSl: feedback.registerSl,
				strategiesSl: feedback.strategiesSl,
				tipSl: feedback.tipSl,
			},
		};
	}
	if (value.done) return null; // ob koncu je povratna informacija obvezna
	return { reply: value.reply, done: false };
}

export type RequestCheck<T> =
	{ ok: true; value: T } | { ok: false; error: string };

export function parseFeedbackRequest(
	value: unknown,
): RequestCheck<FeedbackRequest> {
	if (
		!isRecord(value) ||
		!isText(value.taskId, 100) ||
		!AI_GENRES.includes(value.genre as AiGenre) ||
		!isText(value.promptSl, 1000) ||
		typeof value.text !== "string"
	) {
		return { ok: false, error: "Neveljavna zahteva." };
	}
	const words = countWords(value.text);
	if (words < MIN_FEEDBACK_WORDS || words > MAX_FEEDBACK_WORDS) {
		return {
			ok: false,
			error: `Besedilo mora imeti od ${MIN_FEEDBACK_WORDS} do ${MAX_FEEDBACK_WORDS} besed.`,
		};
	}
	const range =
		Number.isInteger(value.minWords) &&
		Number.isInteger(value.maxWords) &&
		(value.minWords as number) > 0 &&
		(value.maxWords as number) >= (value.minWords as number)
			? {
					minWords: value.minWords as number,
					maxWords: value.maxWords as number,
				}
			: {};
	return {
		ok: true,
		value: {
			taskId: value.taskId,
			genre: value.genre as AiGenre,
			promptSl: value.promptSl,
			text: value.text,
			...range,
		},
	};
}

export function parseChatRequest(value: unknown): RequestCheck<ChatRequest> {
	if (
		!isRecord(value) ||
		!isText(value.scenarioId, 100) ||
		!Array.isArray(value.messages) ||
		value.messages.length > MAX_CHAT_MESSAGES
	) {
		return { ok: false, error: "Neveljavna zahteva." };
	}
	const messages: ChatMessage[] = [];
	for (const message of value.messages) {
		if (
			!isRecord(message) ||
			(message.role !== "user" && message.role !== "assistant") ||
			!isText(message.content, 1500)
		) {
			return { ok: false, error: "Neveljavno sporočilo v pogovoru." };
		}
		messages.push({ role: message.role, content: message.content });
	}
	if (
		messages.filter((message) => message.role === "user").length >
		MAX_CHAT_STUDENT_TURNS
	) {
		return { ok: false, error: "Pogovor je že končan." };
	}
	const finish = value.finish === true;
	if (
		messages.length === 0 ||
		(!finish && messages[messages.length - 1].role !== "user")
	) {
		return { ok: false, error: "Zadnje sporočilo mora biti tvoje." };
	}
	return {
		ok: true,
		value: {
			scenarioId: value.scenarioId,
			messages,
			...(finish ? { finish: true } : {}),
		},
	};
}
