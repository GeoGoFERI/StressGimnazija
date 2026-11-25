import { describe, expect, it } from "vitest";
import { getVisibleStreak, updateStreak } from "./streak";

describe("updateStreak", () => {
	it("začne nov niz", () => {
		expect(updateStreak(undefined, "2026-12-07")).toEqual({
			count: 1,
			lastDay: "2026-12-07",
		});
	});
	it("ne šteje dvakrat na isti dan", () => {
		const streak = { count: 4, lastDay: "2026-12-07" };
		expect(updateStreak(streak, "2026-12-07")).toBe(streak);
	});
	it("podaljša niz naslednji dan", () => {
		expect(
			updateStreak({ count: 4, lastDay: "2026-12-31" }, "2027-01-01"),
		).toEqual({
			count: 5,
			lastDay: "2027-01-01",
		});
	});
	it("po izpuščenem dnevu začne znova", () => {
		expect(
			updateStreak({ count: 9, lastDay: "2026-12-05" }, "2026-12-07")
				.count,
		).toBe(1);
	});
	it("prikaže 0, ko je niz prekinjen", () => {
		expect(
			getVisibleStreak({ count: 3, lastDay: "2026-12-06" }, "2026-12-07"),
		).toBe(3);
		expect(
			getVisibleStreak({ count: 3, lastDay: "2026-12-05" }, "2026-12-07"),
		).toBe(0);
	});
});
