import { describe, expect, it } from "vitest";
import type { Mission, MissionStep } from "../models/mission";
import type { MissionProgress, ProgressMap } from "../models/progress";
import type { Band, Strand } from "../models/strand";
import {
	CHAT_STEP_KEY,
	findStepForStrand,
	getMaturaPrediction,
	getMissionProgression,
	getNextStep,
	getStepStatuses,
	getStrandLevel,
	getStrandLevels,
	getWeakestStrand,
	isMissionComplete,
	type StrandLevel,
} from "./mastery";

function step(
	id: MissionStep["id"],
	strand: Strand,
	optional = false,
): MissionStep {
	return {
		id,
		labelSl: id,
		strand,
		minutes: 3,
		optional: optional || undefined,
		task: { type: "phrases", id: `${id}-task`, phraseIds: [] },
	};
}

function mission(id: string, order: number, band: Band): Mission {
	return {
		id,
		order,
		band,
		themeSl: id,
		title: id,
		icon: "",
		phrases: [],
		steps: [
			step("beri", "sprejemanje"),
			step("fraze", "jezik"),
			step("posreduj", "posredovanje"),
			step("pisi", "tvorjenje", true),
		],
	};
}

function done(accuracy: number, ...ids: string[]): MissionProgress {
	return {
		steps: Object.fromEntries(
			ids.map((id) => [id, { accuracy, items: 6, at: 0 }]),
		),
	};
}

const missions = [
	mission("a", 1, "B1"),
	mission("b", 2, "B2"),
	mission("c", 3, "B2"),
	mission("d", 4, "C1"),
	mission("e", 5, "C1"),
];

describe("isMissionComplete", () => {
	it("zahteva vse obvezne korake, pisanje ne", () => {
		expect(isMissionComplete(missions[0], undefined)).toBe(false);
		expect(isMissionComplete(missions[0], done(1, "beri", "fraze"))).toBe(
			false,
		);
		expect(
			isMissionComplete(
				missions[0],
				done(1, "beri", "fraze", "posreduj"),
			),
		).toBe(true);
	});
});

describe("getMissionProgression", () => {
	it("odklepa misije po vrsti", () => {
		const progress: ProgressMap = {
			a: done(1, "beri", "fraze", "posreduj"),
		};
		expect(
			getMissionProgression(missions, progress).map((e) => e.status),
		).toEqual(["done", "current", "locked", "locked", "locked"]);
	});
	it("unlockAll odklene vse", () => {
		expect(
			getMissionProgression(missions, {}, true).every(
				(e) => e.status === "current",
			),
		).toBe(true);
	});
});

describe("getNextStep", () => {
	it("najprej vrne obvezne korake, nato pisanje", () => {
		expect(getNextStep(missions[0], done(1, "beri"))?.id).toBe("fraze");
		expect(
			getNextStep(missions[0], done(1, "beri", "fraze", "posreduj"))?.id,
		).toBe("pisi");
		expect(
			getNextStep(
				missions[0],
				done(1, "beri", "fraze", "posreduj", "pisi"),
			),
		).toBeNull();
	});
});

describe("getStrandLevel", () => {
	it("brez rezultatov ni stopnje", () => {
		expect(getStrandLevel("jezik", [])).toMatchObject({
			level: null,
			progressToNext: 0,
		});
	});
	it("B1 ob katerem koli rezultatu", () => {
		const level = getStrandLevel("jezik", [{ accuracy: 0.9, band: "B1" }]);
		expect(level.level).toBe("B1");
		expect(level.progressToNext).toBe(0); // ni še B2 rezultatov
	});
	it("B2 ob dveh B2+ rezultatih s povprečjem ≥ 0,70", () => {
		expect(
			getStrandLevel("jezik", [
				{ accuracy: 0.7, band: "B2" },
				{ accuracy: 0.7, band: "C1" },
			]).level,
		).toBe("B2");
		const almost = getStrandLevel("jezik", [{ accuracy: 0.7, band: "B2" }]);
		expect(almost.level).toBe("B1");
		expect(almost.progressToNext).toBeCloseTo(0.75);
	});
	it("C1 ob dveh C1 rezultatih s povprečjem ≥ 0,75", () => {
		expect(
			getStrandLevel("jezik", [
				{ accuracy: 0.8, band: "C1" },
				{ accuracy: 0.7, band: "C1" },
			]).level,
		).toBe("C1");
		const b2 = getStrandLevel("jezik", [
			{ accuracy: 0.6, band: "C1" },
			{ accuracy: 0.9, band: "C1" },
			{ accuracy: 0.6, band: "C1" },
		]);
		expect(b2.level).toBe("B2");
		expect(b2.progressToNext).toBeCloseTo((1 + 0.7 / 0.75) / 2);
	});
});

describe("getStrandLevels", () => {
	it("zbira rezultate po področjih in upošteva klepet", () => {
		const progress: ProgressMap = {
			b: done(0.8, "beri", "fraze", CHAT_STEP_KEY),
			c: done(0.8, "beri", "fraze", CHAT_STEP_KEY),
		};
		const levels = Object.fromEntries(
			getStrandLevels(missions, progress).map((e) => [e.strand, e.level]),
		);
		expect(levels).toEqual({
			sprejemanje: "B2",
			tvorjenje: null,
			interakcija: "B2",
			posredovanje: null,
			jezik: "B2",
		});
	});
});

function lvl(
	strand: Strand,
	level: Band | null,
	progressToNext = 0,
): StrandLevel {
	return { strand, level, progressToNext, results: level ? 1 : 0 };
}

describe("getMaturaPrediction", () => {
	it("potrebuje vsaj 3 področja", () => {
		expect(
			getMaturaPrediction([lvl("jezik", "B2"), lvl("tvorjenje", null)]),
		).toEqual({ band: null, missing: 2 });
	});
	it("vrne mediano (pri sodem številu nižjo)", () => {
		expect(
			getMaturaPrediction([
				lvl("jezik", "C1"),
				lvl("sprejemanje", "B1"),
				lvl("posredovanje", "B2"),
			]).band,
		).toBe("B2");
		expect(
			getMaturaPrediction([
				lvl("jezik", "C1"),
				lvl("sprejemanje", "B1"),
				lvl("posredovanje", "B2"),
				lvl("interakcija", "C1"),
			]).band,
		).toBe("B2");
	});
});

describe("getWeakestStrand", () => {
	it("izbere najnižjo stopnjo, izenačenje odloči napredek", () => {
		expect(
			getWeakestStrand([
				lvl("jezik", "B2", 0.1),
				lvl("sprejemanje", "B1", 0.6),
				lvl("posredovanje", "B1", 0.3),
			])?.strand,
		).toBe("posredovanje");
		expect(
			getWeakestStrand([lvl("jezik", "B1"), lvl("tvorjenje", null)])
				?.strand,
		).toBe("tvorjenje");
	});
});

describe("findStepForStrand", () => {
	it("najde prvi nedokončan korak v odklenjeni misiji", () => {
		const progress: ProgressMap = { a: done(1, "beri", "fraze") };
		expect(
			findStepForStrand(missions, progress, "posredovanje"),
		).toMatchObject({
			mission: { id: "a" },
			step: { id: "posreduj" },
		});
		expect(findStepForStrand(missions, progress, "sprejemanje")).toBeNull();
	});
});

describe("getStepStatuses", () => {
	it("odklepa korake po vrsti", () => {
		const statuses = (p?: MissionProgress, all = false) =>
			getStepStatuses(missions[0], p, all).map((e) => e.status);
		expect(statuses()).toEqual(["current", "locked", "locked", "locked"]);
		expect(statuses(done(1, "beri"))).toEqual([
			"done",
			"current",
			"locked",
			"locked",
		]);
		expect(statuses(done(1, "beri", "fraze", "posreduj"))).toEqual([
			"done",
			"done",
			"done",
			"current",
		]);
		expect(statuses(undefined, true)).toEqual([
			"current",
			"open",
			"open",
			"open",
		]);
	});
});
