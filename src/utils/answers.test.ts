import { describe, expect, it } from "vitest";
import { isAcceptedAnswer, normalizeAnswer } from "./answers";

describe("normalizeAnswer", () => {
	it("poenoti velike črke, presledke, opuščaje in končno piko", () => {
		expect(normalizeAnswer("  Take  It\tWith a Pinch of Salt. ")).toBe(
			"take it with a pinch of salt",
		);
		expect(normalizeAnswer("cater to sb’s interests")).toBe(
			"cater to sb's interests",
		);
	});
});

describe("isAcceptedAnswer", () => {
	it("sprejme le natančno ujemanje po normalizaciji", () => {
		expect(isAcceptedAnswer("Colour", ["colour", "color"])).toBe(true);
		expect(isAcceptedAnswer("color.", ["colour", "color"])).toBe(true);
		expect(isAcceptedAnswer("colours", ["colour", "color"])).toBe(false);
		expect(isAcceptedAnswer("   ", [""])).toBe(false);
	});
});
