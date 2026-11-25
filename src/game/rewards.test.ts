import { describe, expect, it } from "vitest";
import {
	MISSION_COMPLETION_SHELLS,
	getMissionShells,
	getStepShells,
} from "./rewards";

describe("getStepShells", () => {
	it("prvič: round(5 + 10 × točnost)", () => {
		expect(getStepShells(0)).toBe(5);
		expect(getStepShells(1)).toBe(15);
		expect(getStepShells(0.75)).toBe(13);
	});
	it("ponovitev: 3 + 10 × izboljšanje", () => {
		expect(getStepShells(0.9, 0.5)).toBe(7);
		expect(getStepShells(0.4, 0.8)).toBe(3);
	});
	it("zavrne neveljavno točnost", () => {
		expect(() => getStepShells(1.2)).toThrow();
	});
	it("doda bonus ob prvem zaključku misije", () => {
		expect(getMissionShells(1, undefined, true)).toBe(
			15 + MISSION_COMPLETION_SHELLS,
		);
	});
});
