const REPLAY_SHELLS = 3;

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
