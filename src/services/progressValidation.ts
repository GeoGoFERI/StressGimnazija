import { Timestamp } from "firebase/firestore";
import type {
	MissionProgress,
	ReviewEntry,
	StepResult,
	Streak,
} from "../models/progress";

export const STEP_KEY_PATTERN = /^[a-z]{3,10}$/;
const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCount(value: unknown): value is number {
	return (
		typeof value === "number" && Number.isSafeInteger(value) && value >= 0
	);
}

function parseTime(value: unknown): number {
	if (value instanceof Timestamp) return value.toMillis();
	// serverTimestamp() je pred potrditvijo strežnika lahko null
	if (value === null) return Date.now();
	throw new Error("Invalid timestamp.");
}

export function parseStepResult(value: unknown): StepResult {
	if (
		!isRecord(value) ||
		typeof value.accuracy !== "number" ||
		!(value.accuracy >= 0 && value.accuracy <= 1) ||
		!isCount(value.items) ||
		value.items < 1 ||
		value.items > 200
	) {
		throw new Error("Invalid step result.");
	}
	return {
		accuracy: value.accuracy,
		items: value.items,
		at: parseTime(value.at),
	};
}

export function parseMissionProgress(value: unknown): MissionProgress {
	if (
		!isRecord(value) ||
		Object.keys(value).some(
			(key) => !["steps", "completedAt"].includes(key),
		) ||
		!isRecord(value.steps)
	) {
		throw new Error("Invalid mission progress.");
	}
	const steps: MissionProgress["steps"] = {};
	for (const [key, result] of Object.entries(value.steps)) {
		if (!STEP_KEY_PATTERN.test(key)) throw new Error("Invalid step key.");
		steps[key] = parseStepResult(result);
	}
	return value.completedAt === undefined
		? { steps }
		: { steps, completedAt: parseTime(value.completedAt) };
}

export function parseReviewEntry(value: unknown): ReviewEntry {
	if (
		!isRecord(value) ||
		!isCount(value.box) ||
		value.box > 4 ||
		typeof value.due !== "string" ||
		!DAY_PATTERN.test(value.due) ||
		!isCount(value.lapses)
	) {
		throw new Error("Invalid review entry.");
	}
	return { box: value.box, due: value.due, lapses: value.lapses };
}

// Neveljaven ali manjkajoč niz obravnavamo kot prazen
export function parseStreak(value: unknown): Streak {
	if (
		isRecord(value) &&
		isCount(value.count) &&
		typeof value.lastDay === "string" &&
		(value.lastDay === "" || DAY_PATTERN.test(value.lastDay))
	) {
		return { count: value.count, lastDay: value.lastDay };
	}
	return { count: 0, lastDay: "" };
}
