import type { Mission } from "../models/mission";
import { bandRank, type Band } from "../models/strand";
import type { ChoiceQuestion, UseOfEnglishItem } from "../models/task";
import { isAcceptedAnswer } from "../utils/answers";

export const MATURA_MINUTES = 35;
export const MATURA_UOE_ITEMS = 8;
export const MATURA_HISTORY_SIZE = 5;

export type MaturaPart = "reading" | "useOfEnglish" | "listening";

export interface MaturaSet {
	reading: {
		missionId: string;
		title: string;
		text: string;
		questions: ChoiceQuestion[];
	};
	useOfEnglish: UseOfEnglishItem[];
	listening: {
		missionId: string;
		recordingId: string;
		questions: ChoiceQuestion[];
	} | null;
}

export type MaturaAnswers = Partial<Record<string, number | string>>;

export interface PartScore {
	correct: number;
	total: number;
}

export interface MaturaAttempt {
	at: number;
	scores: Partial<Record<MaturaPart, PartScore>>;
	percent: number;
}

function pick<T>(items: readonly T[], random: () => number): T {
	return items[Math.floor(random() * items.length)];
}

function shuffled<T>(items: readonly T[], random: () => number): T[] {
	const result = [...items];
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}
	return result;
}

// Sestavi vadbo: branje iz misije napovedane ravni ali višje, 8 postavk
// rabe jezika iz različnih misij in (če so posnetki) slušno razumevanje.
export function buildMaturaSet(
	missions: readonly Mission[],
	predicted: Band | null,
	listeningAvailable: boolean,
	random: () => number = Math.random,
): MaturaSet {
	const minRank = bandRank(predicted ?? "B1");
	const readingPool = missions.flatMap((mission) =>
		bandRank(mission.band) >= minRank
			? mission.steps.flatMap((step) =>
					step.task.type === "reading"
						? [{ mission, task: step.task }]
						: [],
				)
			: [],
	);
	const reading = pick(readingPool, random);

	// največ dve postavki iz iste misije, da je vadba raznolika
	const uoePool = shuffled(
		missions.flatMap((mission) =>
			mission.steps.flatMap((step) =>
				step.task.type === "useOfEnglish"
					? step.task.items.map((item) => ({
							missionId: mission.id,
							item,
						}))
					: [],
			),
		),
		random,
	);
	const perMission = new Map<string, number>();
	const useOfEnglish: UseOfEnglishItem[] = [];
	for (const { missionId, item } of uoePool) {
		if (useOfEnglish.length === MATURA_UOE_ITEMS) break;
		const count = perMission.get(missionId) ?? 0;
		if (count >= 2) continue;
		perMission.set(missionId, count + 1);
		useOfEnglish.push(item);
	}

	const listeningPool = missions.flatMap((mission) =>
		mission.steps.flatMap((step) =>
			step.task.type === "listening"
				? [{ mission, task: step.task }]
				: [],
		),
	);
	const listening =
		listeningAvailable && listeningPool.length
			? pick(listeningPool, random)
			: null;

	return {
		reading: {
			missionId: reading.mission.id,
			title: reading.task.title,
			text: reading.task.text,
			questions: reading.task.questions,
		},
		useOfEnglish,
		listening: listening
			? {
					missionId: listening.mission.id,
					recordingId: listening.task.recordingId,
					questions: listening.task.questions,
				}
			: null,
	};
}

export function isUseOfEnglishCorrect(
	item: UseOfEnglishItem,
	answer: number | string | undefined,
): boolean {
	if (answer === undefined) return false;
	if (item.kind === "mcCloze") return answer === item.answer;
	return (
		typeof answer === "string" && isAcceptedAnswer(answer, item.accepted)
	);
}

function scoreChoices(
	questions: ChoiceQuestion[],
	answers: MaturaAnswers,
): PartScore {
	return {
		correct: questions.filter(
			(question) => answers[question.id] === question.answer,
		).length,
		total: questions.length,
	};
}

export function scoreMatura(
	set: MaturaSet,
	answers: MaturaAnswers,
	at = Date.now(),
): MaturaAttempt {
	const scores: MaturaAttempt["scores"] = {
		reading: scoreChoices(set.reading.questions, answers),
		useOfEnglish: {
			correct: set.useOfEnglish.filter((item) =>
				isUseOfEnglishCorrect(item, answers[item.id]),
			).length,
			total: set.useOfEnglish.length,
		},
	};
	if (set.listening)
		scores.listening = scoreChoices(set.listening.questions, answers);
	const parts = Object.values(scores) as PartScore[];
	const correct = parts.reduce((sum, part) => sum + part.correct, 0);
	const total = parts.reduce((sum, part) => sum + part.total, 0);
	return {
		at,
		scores,
		percent: total ? Math.round((correct / total) * 100) : 0,
	};
}

// Zgodovina zadnjih 5 poskusov samo v localStorage (ne v misijah)
export function historyKey(userId: string): string {
	return `stress.matura.${userId}`;
}

export function parseHistory(raw: string | null): MaturaAttempt[] {
	if (!raw) return [];
	try {
		const value: unknown = JSON.parse(raw);
		if (!Array.isArray(value)) return [];
		return value
			.filter(
				(entry): entry is MaturaAttempt =>
					typeof entry === "object" &&
					entry !== null &&
					typeof entry.at === "number" &&
					typeof entry.percent === "number" &&
					typeof entry.scores === "object",
			)
			.slice(0, MATURA_HISTORY_SIZE);
	} catch {
		return [];
	}
}

export function addToHistory(
	history: MaturaAttempt[],
	attempt: MaturaAttempt,
): MaturaAttempt[] {
	return [attempt, ...history].slice(0, MATURA_HISTORY_SIZE);
}
