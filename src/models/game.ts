// Rezultat ene naloge (koraka) po koncu seje
export interface TaskResult {
	taskType: string;
	totalItems: number;
	firstTryCorrect: number;
	rawIncorrectSubmissions: number;
	firstAttemptErrorItems: number;
}

export interface GameSessionInput {
	taskType: string;
	itemIds: readonly string[];
}

export type GameSessionAction = {
	type: "answer";
	itemId: string;
	correct: boolean;
};
