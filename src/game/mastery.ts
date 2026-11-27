import type { Mission, MissionStep } from "../models/mission";
import type { MissionProgress, ProgressMap } from "../models/progress";
import {
	BANDS,
	STRANDS,
	bandRank,
	type Band,
	type Strand,
} from "../models/strand";

// Ključ rezultata pogovora z AI (ni korak misije, a šteje za interakcijo)
export const CHAT_STEP_KEY = "klepet";

const EXTRA_STEP_STRANDS: Record<string, Strand> = {
	[CHAT_STEP_KEY]: "interakcija",
};

interface LevelRule {
	band: Band;
	minBand: Band;
	minCount: number;
	minMean: number;
}

// Pogoji za stopnjo, od najvišje navzdol
const LEVEL_RULES: Record<"B2" | "C1", LevelRule> = {
	C1: { band: "C1", minBand: "C1", minCount: 2, minMean: 0.75 },
	B2: { band: "B2", minBand: "B2", minCount: 2, minMean: 0.7 },
};

export interface StrandResult {
	accuracy: number;
	band: Band;
}

export interface StrandLevel {
	strand: Strand;
	level: Band | null;
	progressToNext: number; // 0–1
	results: number;
}

export function isMissionComplete(
	mission: Mission,
	progress: MissionProgress | undefined,
): boolean {
	if (!progress) return false;
	return mission.steps
		.filter((step) => !step.optional)
		.every((step) => progress.steps[step.id] !== undefined);
}

export function getStrandResults(
	missions: readonly Mission[],
	progress: ProgressMap,
): Record<Strand, StrandResult[]> {
	const byStrand = Object.fromEntries(
		STRANDS.map((strand) => [strand, [] as StrandResult[]]),
	) as Record<Strand, StrandResult[]>;
	for (const mission of missions) {
		const saved = progress[mission.id];
		if (!saved) continue;
		for (const step of mission.steps) {
			const result = saved.steps[step.id];
			if (result) {
				byStrand[step.strand].push({
					accuracy: result.accuracy,
					band: mission.band,
				});
			}
		}
		for (const [key, strand] of Object.entries(EXTRA_STEP_STRANDS)) {
			const result = saved.steps[key];
			if (result) {
				byStrand[strand].push({
					accuracy: result.accuracy,
					band: mission.band,
				});
			}
		}
	}
	return byStrand;
}

function evaluateRule(results: readonly StrandResult[], rule: LevelRule) {
	const qualifying = results.filter(
		(result) => bandRank(result.band) >= bandRank(rule.minBand),
	);
	const mean =
		qualifying.length === 0
			? 0
			: qualifying.reduce((sum, result) => sum + result.accuracy, 0) /
				qualifying.length;
	const met =
		qualifying.length >= rule.minCount &&
		mean >= rule.minMean - Number.EPSILON;
	// delež izpolnjenosti: povprečje dela za število in dela za povprečje
	const countPart = Math.min(1, qualifying.length / rule.minCount);
	const meanPart =
		qualifying.length === 0 ? 0 : Math.min(1, mean / rule.minMean);
	return { met, progress: (countPart + meanPart) / 2 };
}

export function getStrandLevel(
	strand: Strand,
	results: readonly StrandResult[],
): StrandLevel {
	const c1 = evaluateRule(results, LEVEL_RULES.C1);
	const b2 = evaluateRule(results, LEVEL_RULES.B2);
	let level: Band | null = null;
	let progressToNext = 0;
	if (c1.met) {
		level = "C1";
		progressToNext = 1;
	} else if (b2.met) {
		level = "B2";
		progressToNext = c1.progress;
	} else if (results.length > 0) {
		level = "B1";
		progressToNext = b2.progress;
	}
	return { strand, level, progressToNext, results: results.length };
}

export function getStrandLevels(
	missions: readonly Mission[],
	progress: ProgressMap,
): StrandLevel[] {
	const results = getStrandResults(missions, progress);
	return STRANDS.map((strand) => getStrandLevel(strand, results[strand]));
}

export const MATURA_MIN_STRANDS = 3;

export type MaturaPrediction =
	{ band: Band; missing: 0 } | { band: null; missing: number }; // število manjkajočih področij

// Mediana ne-praznih področij. Pri sodem številu vzamemo nižjo sredino,
// da napoved ni preveč optimistična.
export function getMaturaPrediction(
	levels: readonly StrandLevel[],
): MaturaPrediction {
	const ranks = levels
		.flatMap((entry) => (entry.level ? [bandRank(entry.level)] : []))
		.sort((a, b) => a - b);
	if (ranks.length < MATURA_MIN_STRANDS) {
		return { band: null, missing: MATURA_MIN_STRANDS - ranks.length };
	}
	return {
		band: BANDS[ranks[Math.floor((ranks.length - 1) / 2)]],
		missing: 0,
	};
}

// Najnižja stopnja (brez podatkov je najnižje), izenačenja odloči manjši napredek
export function getWeakestStrand(
	levels: readonly StrandLevel[],
): StrandLevel | null {
	if (levels.length === 0) return null;
	const rank = (entry: StrandLevel) =>
		entry.level ? bandRank(entry.level) : -1;
	return [...levels].sort(
		(a, b) =>
			rank(a) - rank(b) ||
			a.progressToNext - b.progressToNext ||
			STRANDS.indexOf(a.strand) - STRANDS.indexOf(b.strand),
	)[0];
}

export type MissionStatus = "locked" | "current" | "done";

export function getMissionProgression(
	missions: readonly Mission[],
	progress: ProgressMap,
	unlockAll = false,
) {
	const ordered = [...missions].sort((a, b) => a.order - b.order);
	return ordered.map((mission, index) => {
		let status: MissionStatus = "locked";
		if (isMissionComplete(mission, progress[mission.id])) {
			status = "done";
		} else if (
			unlockAll ||
			index === 0 ||
			isMissionComplete(
				ordered[index - 1],
				progress[ordered[index - 1].id],
			)
		) {
			status = "current";
		}
		return { mission, status };
	});
}

export function getMissionStatus(
	missions: readonly Mission[],
	progress: ProgressMap,
	missionId: string,
	unlockAll = false,
): MissionStatus {
	return (
		getMissionProgression(missions, progress, unlockAll).find(
			(entry) => entry.mission.id === missionId,
		)?.status ?? "locked"
	);
}

// Naslednji korak brez rezultata; obvezni koraki imajo prednost pred neobveznimi
export function getNextStep(
	mission: Mission,
	progress: MissionProgress | undefined,
): MissionStep | null {
	const open = mission.steps.filter((step) => !progress?.steps[step.id]);
	return open.find((step) => !step.optional) ?? open[0] ?? null;
}

// Prvi nedokončan korak z danim področjem v odklenjenih misijah
export function findStepForStrand(
	missions: readonly Mission[],
	progress: ProgressMap,
	strand: Strand,
	unlockAll = false,
): { mission: Mission; step: MissionStep } | null {
	for (const { mission, status } of getMissionProgression(
		missions,
		progress,
		unlockAll,
	)) {
		if (status === "locked") continue;
		const step = mission.steps.find(
			(candidate) =>
				candidate.strand === strand &&
				!progress[mission.id]?.steps[candidate.id],
		);
		if (step) return { mission, step };
	}
	return null;
}

export function getMissionMinutes(mission: Mission): number {
	return mission.steps
		.filter((step) => !step.optional)
		.reduce((sum, step) => sum + step.minutes, 0);
}

export type StepStatus = "done" | "current" | "open" | "locked";

// Korak se odklene, ko so opravljeni vsi prejšnji obvezni koraki.
// "current" je prvi odklenjen, še neopravljen korak.
export function getStepStatuses(
	mission: Mission,
	progress: MissionProgress | undefined,
	unlockAll = false,
): { step: MissionStep; status: StepStatus }[] {
	let requiredOpen = false;
	let currentTaken = false;
	return mission.steps.map((step) => {
		const done = progress?.steps[step.id] !== undefined;
		let status: StepStatus;
		if (done) status = "done";
		else if (requiredOpen && !unlockAll) status = "locked";
		else if (!currentTaken) status = "current";
		else status = "open";
		if (status === "current") currentTaken = true;
		if (!done && !step.optional) requiredOpen = true;
		return { step, status };
	});
}
