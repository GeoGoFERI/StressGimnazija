import type { Phrase } from "./phrase";
import type { Band, Strand } from "./strand";
import type { Task } from "./task";

export type StepId =
	"beri" | "poslusaj" | "fraze" | "vaja" | "posreduj" | "pisi";

export const STEP_ORDER: readonly StepId[] = [
	"beri",
	"poslusaj",
	"fraze",
	"vaja",
	"posreduj",
	"pisi",
];

export interface MissionStep {
	id: StepId;
	labelSl: string;
	strand: Strand;
	minutes: number;
	task: Task;
	optional?: boolean; // true samo za "pisi"
}

export interface Mission {
	id: string;
	order: number; // 1–13
	band: Band;
	themeSl: string;
	title: string;
	icon: string; // pot do OpenMoji slike
	phrases: Phrase[];
	steps: MissionStep[];
}
