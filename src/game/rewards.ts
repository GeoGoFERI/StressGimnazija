import type { GameResult } from "../models/game";
import { getGameStars } from "./scoring";

const SHELLS_PER_STAR = 5;
const MEMORY_SHELLS = 10;
const REPLAY_SHELLS = 3;

function getCompletionShells(result: GameResult): number {
	const stars = getGameStars(result);
	return stars === null ? MEMORY_SHELLS : stars * SHELLS_PER_STAR;
}

export function getGameShells(
	attempt: GameResult,
	previous?: GameResult,
): number {
	const reward = getCompletionShells(attempt);
	if (!previous) return reward;
	if (previous.gameType !== attempt.gameType) {
		throw new Error("Cannot compare different games.");
	}
	return REPLAY_SHELLS + Math.max(0, reward - getCompletionShells(previous));
}

export const MISSION_COMPLETION_SHELLS = 20;

function assertAccuracy(accuracy: number) {
	if (!Number.isFinite(accuracy) || accuracy < 0 || accuracy > 1) {
		throw new Error("Accuracy must be between zero and one.");
	}
}

// Školjke za opravljen korak; ponovitev da 3 + 10 × izboljšanje
export function getStepShells(
	accuracy: number,
	previousAccuracy?: number,
): number {
	assertAccuracy(accuracy);
	if (previousAccuracy === undefined) return Math.round(5 + 10 * accuracy);
	assertAccuracy(previousAccuracy);
	return (
		REPLAY_SHELLS +
		Math.round(10 * Math.max(0, accuracy - previousAccuracy))
	);
}

export function getMissionShells(
	accuracy: number,
	previousAccuracy: number | undefined,
	newlyCompleted: boolean,
): number {
	return (
		getStepShells(accuracy, previousAccuracy) +
		(newlyCompleted ? MISSION_COMPLETION_SHELLS : 0)
	);
}
