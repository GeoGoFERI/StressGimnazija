import type { Mission, MissionStep } from "../../models/mission";
import type { Task } from "../../models/task";
import type { StepAttempt } from "../../services/progress";

export interface TaskProps<T extends Task["type"]> {
	mission: Mission;
	step: MissionStep;
	task: Extract<Task, { type: T }>;
	onFinish: (attempt: StepAttempt, unsaved?: string) => void;
	onBack: () => void;
}

export function choiceAttempt(
	firstTryCorrect: number,
	total: number,
	reviewPhraseIds: string[] = [],
): StepAttempt {
	return { accuracy: firstTryCorrect / total, items: total, reviewPhraseIds };
}
