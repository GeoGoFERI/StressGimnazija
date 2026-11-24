import { describe, expect, it } from "vitest";
import { addDays, daysBetween, getLocalDay } from "./date";

describe("date", () => {
	it("uporablja ljubljanski čas", () => {
		// 23:30 UTC 31. 12. je v Ljubljani že novo leto
		expect(getLocalDay(new Date("2026-12-31T23:30:00Z"))).toBe(
			"2027-01-01",
		);
		expect(getLocalDay(new Date("2026-07-01T21:59:00Z"))).toBe(
			"2026-07-01",
		);
		expect(getLocalDay(new Date("2026-07-01T22:00:00Z"))).toBe(
			"2026-07-02",
		);
	});

	it("prišteva dneve čez mesece in prestopna leta", () => {
		expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
		expect(addDays("2026-12-31", 7)).toBe("2027-01-07");
		expect(daysBetween("2026-03-28", "2026-03-30")).toBe(2);
	});
});
