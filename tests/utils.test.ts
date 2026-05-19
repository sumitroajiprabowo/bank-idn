import { describe, expect, it } from "vitest";
import { sanitize } from "../src/utils";

describe("sanitize", () => {
	it("removes spaces", () => {
		expect(sanitize("123 456 7890")).toBe("1234567890");
	});

	it("removes dashes", () => {
		expect(sanitize("123-456-7890")).toBe("1234567890");
	});

	it("removes dots", () => {
		expect(sanitize("123.456.7890")).toBe("1234567890");
	});

	it("removes underscores", () => {
		expect(sanitize("123_456_7890")).toBe("1234567890");
	});

	it("removes mixed separators", () => {
		expect(sanitize("12 3-45_6.78 90")).toBe("1234567890");
	});

	it("returns unchanged if no separators", () => {
		expect(sanitize("1234567890")).toBe("1234567890");
	});

	it("handles empty string", () => {
		expect(sanitize("")).toBe("");
	});

	it("removes tabs and newlines", () => {
		expect(sanitize("123\t456\n789")).toBe("123456789");
	});
});
