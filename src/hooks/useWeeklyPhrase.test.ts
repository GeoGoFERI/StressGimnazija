import { describe, expect, it } from "vitest";
import { allPhrases } from "../data/missions";
import { getWeeklyPhrase } from "./useWeeklyPhrase";

describe("getWeeklyPhrase", () => {
	it("izbere frazo glede na teden po ljubljanskem času", () => {
		const first = getWeeklyPhrase(new Date("2027-01-01T10:00:00Z"));
		expect(first.order).toBe(1);
		expect(first.phrase).toBe(allPhrases[0]);
		const later = getWeeklyPhrase(new Date("2027-01-15T10:00:00Z"));
		expect(later.order).toBe(3);
		expect(later.phrase).toBe(allPhrases[2 % allPhrases.length]);
		// silvestrovo zvečer UTC je v Ljubljani že novo leto
		expect(getWeeklyPhrase(new Date("2026-12-31T23:30:00Z")).order).toBe(1);
	});
});
