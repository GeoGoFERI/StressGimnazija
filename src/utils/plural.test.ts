import { describe, expect, it } from "vitest";
import { plural } from "./plural";

const forms: [string, string, string, string] = [
	"misija",
	"misiji",
	"misije",
	"misij",
];

describe("plural", () => {
	it("izbere slovensko dvojino in množino", () => {
		expect(plural(1, forms)).toBe("1 misija");
		expect(plural(2, forms)).toBe("2 misiji");
		expect(plural(3, forms)).toBe("3 misije");
		expect(plural(4, forms)).toBe("4 misije");
		expect(plural(5, forms)).toBe("5 misij");
		expect(plural(0, forms)).toBe("0 misij");
	});

	it("gleda zadnji dve števki", () => {
		expect(plural(101, forms)).toBe("101 misija");
		expect(plural(102, forms)).toBe("102 misiji");
		expect(plural(111, forms)).toBe("111 misij");
	});
});
