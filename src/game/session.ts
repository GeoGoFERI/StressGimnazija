import type {
	GameSessionAction,
	GameSessionInput,
	TaskResult,
} from "../models/game";

interface SessionItem {
	readonly id: string;
	readonly resolved: boolean;
	readonly hadError: boolean;
}

export interface GameSessionState {
	readonly taskType: string;
	readonly items: readonly SessionItem[];
	readonly rawIncorrectSubmissions: number;
}

export function createGameSession(input: GameSessionInput): GameSessionState {
	if (
		input.itemIds.length === 0 ||
		input.itemIds.some((id) => !id.trim()) ||
		new Set(input.itemIds).size !== input.itemIds.length
	) {
		throw new Error("A session requires nonempty, unique item IDs.");
	}
	return {
		taskType: input.taskType,
		items: input.itemIds.map((id) => ({
			id,
			resolved: false,
			hadError: false,
		})),
		rawIncorrectSubmissions: 0,
	};
}

// Postavka je rešena šele s pravilnim odgovorom; vsaka napaka pred tem
// pomeni, da ni bila pravilna v prvem poskusu.
export function gameSessionReducer(
	state: GameSessionState,
	action: GameSessionAction,
): GameSessionState {
	if (state.items.every((item) => item.resolved)) return state;
	const target = state.items.find((item) => item.id === action.itemId);
	if (!target || target.resolved) return state;
	return {
		...state,
		items: state.items.map((item) =>
			item === target
				? {
						...item,
						resolved: action.correct,
						hadError: item.hadError || !action.correct,
					}
				: item,
		),
		rawIncorrectSubmissions:
			state.rawIncorrectSubmissions + (action.correct ? 0 : 1),
	};
}

export function getSessionSummary(state: GameSessionState) {
	const totalCount = state.items.length;
	const resolvedCount = state.items.filter((item) => item.resolved).length;
	const firstAttemptErrorItems = state.items.filter(
		(item) => item.hadError,
	).length;
	const firstTryCorrect = state.items.filter(
		(item) => item.resolved && !item.hadError,
	).length;
	const isComplete = totalCount > 0 && resolvedCount === totalCount;
	const result: TaskResult = {
		taskType: state.taskType,
		totalItems: totalCount,
		firstTryCorrect,
		rawIncorrectSubmissions: state.rawIncorrectSubmissions,
		firstAttemptErrorItems,
	};
	return {
		resolvedCount,
		totalCount,
		progress: totalCount === 0 ? 0 : resolvedCount / totalCount,
		isComplete,
		firstTryCorrect,
		erroredItemIds: state.items
			.filter((item) => item.hadError)
			.map((item) => item.id),
		result: isComplete ? result : null,
	};
}

export function getAccuracy(result: TaskResult): number {
	return result.totalItems === 0
		? 0
		: result.firstTryCorrect / result.totalItems;
}
