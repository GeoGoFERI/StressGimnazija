// Rezultat enega koraka misije, shranjen v users/{uid}/missions/{missionId}
export interface StepResult {
	accuracy: number; // 0–1
	items: number; // 1–200
	at: number; // čas v ms
}

export interface MissionProgress {
	steps: Partial<Record<string, StepResult>>;
	completedAt?: number;
}

export type ProgressMap = Readonly<Record<string, MissionProgress>>;

// Shranjeno v users/{uid}/review/{phraseId}
export interface ReviewEntry {
	box: number; // 0–4, 4 = osvojeno
	due: string; // YYYY-MM-DD
	lapses: number;
}

export interface Streak {
	count: number;
	lastDay: string; // YYYY-MM-DD po ljubljanskem času, "" če še ni niza
}
