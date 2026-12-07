import { describe, expect, it } from "vitest";
import { missions } from "../data/missions";
import {
	MATURA_UOE_ITEMS,
	addToHistory,
	buildMaturaSet,
	parseHistory,
	scoreMatura,
	type MaturaAttempt,
} from "./matura";

function seeded(seed: number) {
	return () => {
		seed = (seed * 16807) % 2147483647;
		return (seed - 1) / 2147483646;
	};
}

describe("buildMaturaSet", () => {
	it("izbere branje napovedane ravni ali višje", () => {
		for (let seed = 1; seed < 30; seed++) {
			const set = buildMaturaSet(missions, "C1", false, seeded(seed));
			expect(
				missions.find((m) => m.id === set.reading.missionId)?.band,
			).toBe("C1");
			expect(set.listening).toBeNull();
		}
	});
	it("sestavi 8 postavk rabe jezika, največ 2 iz iste misije", () => {
		const set = buildMaturaSet(missions, null, true, seeded(7));
		expect(set.useOfEnglish).toHaveLength(MATURA_UOE_ITEMS);
		expect(new Set(set.useOfEnglish.map((item) => item.id)).size).toBe(
			MATURA_UOE_ITEMS,
		);
		const perMission = new Map<string, number>();
		for (const item of set.useOfEnglish) {
			const missionId = item.id.replace(/-u\d+$/, "");
			perMission.set(missionId, (perMission.get(missionId) ?? 0) + 1);
		}
		expect(Math.max(...perMission.values())).toBeLessThanOrEqual(2);
		expect(set.listening?.questions).toHaveLength(6);
	});
});

describe("scoreMatura", () => {
	it("oceni vsak del posebej", () => {
		const set = buildMaturaSet(missions, "B1", true, seeded(3));
		const answers: Record<string, number | string> = {};
		set.reading.questions.forEach((q) => (answers[q.id] = q.answer));
		for (const item of set.useOfEnglish) {
			answers[item.id] =
				item.kind === "mcCloze"
					? item.answer
					: ` ${item.accepted[0].toUpperCase()} `;
		}
		const attempt = scoreMatura(set, answers, 1);
		expect(attempt.scores.reading).toEqual({ correct: 6, total: 6 });
		expect(attempt.scores.useOfEnglish).toEqual({ correct: 8, total: 8 });
		expect(attempt.scores.listening).toEqual({ correct: 0, total: 6 });
		expect(attempt.percent).toBe(70);
	});
});

describe("history", () => {
	it("hrani zadnjih 5 poskusov in prenese pokvarjene podatke", () => {
		let history: MaturaAttempt[] = [];
		for (let i = 0; i < 7; i++)
			history = addToHistory(history, { at: i, scores: {}, percent: i });
		expect(history.map((h) => h.at)).toEqual([6, 5, 4, 3, 2]);
		expect(parseHistory(JSON.stringify(history))).toHaveLength(5);
		expect(parseHistory("not json")).toEqual([]);
		expect(parseHistory(null)).toEqual([]);
	});
});
