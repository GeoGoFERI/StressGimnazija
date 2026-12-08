import { describe, expect, it } from "vitest";
import { findSpan } from "./spans";

describe("findSpan", () => {
	it("ima raje cele besede", () => {
		const text = "Hi Emma, what i do in my spare time";
		expect(findSpan(text, "i")).toBe(text.indexOf(" i ") + 1);
		expect(findSpan(text, "spare time")).toBe(text.indexOf("spare time"));
	});
	it("pade nazaj na navadno iskanje in upošteva začetek", () => {
		expect(findSpan("climbing", "limb")).toBe(1);
		expect(findSpan("we was, we was", "we was", 3)).toBe(8);
		expect(findSpan("abc", "x")).toBe(-1);
	});
});
