import { createContext, useContext } from "react";
import type { User } from "../models/user";
import type {
	ReviewAnswer,
	SaveReviewResult,
	SaveStepResult,
	StepAttempt,
} from "../services/progress";

export interface ProgressContextValue {
	user: User | null;
	loading: boolean;
	error: unknown;
	refresh: () => Promise<void>;
	saveStep: (
		missionId: string,
		stepId: string,
		attempt: StepAttempt,
		attemptId?: string,
	) => Promise<SaveStepResult>;
	saveReview: (
		answers: ReviewAnswer[],
		attemptId?: string,
	) => Promise<SaveReviewResult>;
}

export const ProgressContext = createContext<ProgressContextValue | null>(null);

export function useProgress() {
	const progress = useContext(ProgressContext);
	if (!progress) throw new Error("ProgressProvider is required.");
	return progress;
}
