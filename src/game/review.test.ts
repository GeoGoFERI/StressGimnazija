import { describe, expect, it } from "vitest";
import type { Phrase } from "../models/phrase";
import {
	blankExample,
	countBoxes,
	enterReview,
	isPhraseAnswerCorrect,
	scheduleAnswer,
	selectDueReview,
} from "./review";

const today = "2026-12-07";

describe("scheduleAnswer", () => {
	it("pravilni odgovori premikajo frazo po škatlah", () => {
		let entry = scheduleAnswer(undefined, true, today);
		expect(entry).toEqual({ box: 1, due: "2026-12-08", lapses: 0 });
		entry = scheduleAnswer(entry, true, today);
		expect(entry).toEqual({ box: 2, due: "2026-12-10", lapses: 0 });
		entry = scheduleAnswer(entry, true, today);
		expect(entry).toEqual({ box: 3, due: "2026-12-14", lapses: 0 });
		entry = scheduleAnswer(entry, true, today);
		expect(entry.box).toBe(4);
		expect(scheduleAnswer(entry, true, today).box).toBe(4);
	});
	it("napačen odgovor vrne v škatlo 0 in poveča zdrse", () => {
		expect(
			scheduleAnswer({ box: 3, due: today, lapses: 1 }, false, today),
		).toEqual({
			box: 0,
			due: today,
			lapses: 2,
		});
	});
});

describe("enterReview", () => {
	it("doda novo frazo v škatlo 0", () => {
		expect(enterReview(undefined, today)).toEqual({
			box: 0,
			due: today,
			lapses: 0,
		});
	});
	it("obstoječo frazo vrne v škatlo 0 kot zdrs", () => {
		expect(
			enterReview({ box: 2, due: "2026-12-09", lapses: 0 }, today),
		).toEqual({
			box: 0,
			due: today,
			lapses: 1,
		});
	});
});

describe("selectDueReview", () => {
	it("izbere največ 12 zapadlih fraz, najstarejše najprej", () => {
		const entries = Object.fromEntries(
			Array.from({ length: 15 }, (_, i) => [
				`p${String(i).padStart(2, "0")}`,
				{
					box: 1,
					due: `2026-12-${String(15 - i).padStart(2, "0")}`,
					lapses: 0,
				},
			]),
		);
		entries.mastered = { box: 4, due: "2026-01-01", lapses: 0 };
		const due = selectDueReview(entries, today);
		expect(due).toEqual(["p14", "p13", "p12", "p11", "p10", "p09", "p08"]);
		expect(selectDueReview(entries, "2026-12-31")).toHaveLength(12);
		expect(selectDueReview(entries, "2026-12-31")[0]).toBe("p14");
	});
});

describe("countBoxes", () => {
	it("razvrsti po času do ponovitve", () => {
		expect(
			countBoxes(
				{
					a: { box: 0, due: today, lapses: 0 },
					b: { box: 1, due: "2026-12-08", lapses: 0 },
					c: { box: 2, due: "2026-12-10", lapses: 0 },
					d: { box: 3, due: "2026-12-14", lapses: 0 },
					e: { box: 4, due: today, lapses: 0 },
				},
				today,
			),
		).toEqual({ today: 1, in1: 1, in3: 1, in7: 1, mastered: 1 });
	});
});

const phrase: Phrase = {
	id: "go-viral",
	en: "go viral",
	kind: "collocation",
	definition: "to spread quickly online",
	sl: "postati viralen",
	example: "Her video went viral overnight.",
	form: "went viral",
};

describe("phrase answers", () => {
	it("sprejme obliko iz primera ali osnovno obliko", () => {
		expect(isPhraseAnswerCorrect(" Went  Viral ", phrase)).toBe(true);
		expect(isPhraseAnswerCorrect("go viral", phrase)).toBe(true);
		expect(isPhraseAnswerCorrect("goes viral", phrase)).toBe(false);
	});
	it("izpusti frazo v primeru", () => {
		expect(blankExample(phrase)).toBe("Her video _____ overnight.");
	});
});
