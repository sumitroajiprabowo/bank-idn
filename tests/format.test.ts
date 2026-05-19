import { describe, expect, it, vi } from "vitest";
import { formatAccount } from "../src/format";

describe("formatAccount", () => {
	describe("standard format", () => {
		it("formats BCA 10-digit with dashes", () => {
			expect(formatAccount("014", "1234567890", "standard")).toBe("123-456-789-0");
		});

		it("formats BRI 15-digit with dashes", () => {
			expect(formatAccount("002", "123456789012345", "standard")).toBe("123-456-789-012-345");
		});

		it("formats Mandiri 13-digit with dashes", () => {
			expect(formatAccount("008", "1234567890123", "standard")).toBe("123-456-789-012-3");
		});

		it("uses standard as default format", () => {
			expect(formatAccount("014", "1234567890")).toBe("123-456-789-0");
		});
	});

	describe("masked format", () => {
		it("masks all but last 4 digits", () => {
			expect(formatAccount("014", "1234567890", "masked")).toBe("******7890");
		});

		it("masks BRI 15-digit", () => {
			expect(formatAccount("002", "123456789012345", "masked")).toBe("***********2345");
		});

		it("masks Mandiri 13-digit", () => {
			expect(formatAccount("008", "1234567890123", "masked")).toBe("*********0123");
		});
	});

	describe("spaced format", () => {
		it("groups BCA 10-digit in chunks of 4", () => {
			expect(formatAccount("014", "1234567890", "spaced")).toBe("1234 5678 90");
		});

		it("groups BRI 15-digit in chunks of 4", () => {
			expect(formatAccount("002", "123456789012345", "spaced")).toBe("1234 5678 9012 345");
		});

		it("groups BTN 16-digit in chunks of 4", () => {
			expect(formatAccount("200", "1234567890123456", "spaced")).toBe("1234 5678 9012 3456");
		});
	});

	describe("compact format", () => {
		it("returns raw digits", () => {
			expect(formatAccount("014", "1234567890", "compact")).toBe("1234567890");
		});

		it("strips separators from input", () => {
			expect(formatAccount("014", "123-456-7890", "compact")).toBe("1234567890");
		});
	});

	describe("input sanitization", () => {
		it("accepts input with dashes", () => {
			expect(formatAccount("014", "123-456-7890", "standard")).toBe("123-456-789-0");
		});

		it("accepts input with spaces", () => {
			expect(formatAccount("014", "1234 5678 90", "standard")).toBe("123-456-789-0");
		});

		it("accepts input with dots", () => {
			expect(formatAccount("014", "123.456.7890", "standard")).toBe("123-456-789-0");
		});

		it("accepts input with underscores", () => {
			expect(formatAccount("014", "123_456_7890", "standard")).toBe("123-456-789-0");
		});
	});

	describe("error handling", () => {
		it("throws for unknown bank code", () => {
			expect(() => formatAccount("999", "1234567890", "standard")).toThrow(
				'Kode bank "999" tidak terdaftar',
			);
		});

		it("throws for non-digit account", () => {
			expect(() => formatAccount("014", "12345abcde", "standard")).toThrow(
				"Nomor rekening hanya boleh berisi angka",
			);
		});

		it("throws for wrong length (single valid length)", () => {
			expect(() => formatAccount("014", "12345", "standard")).toThrow(
				"Nomor rekening BCA harus 10 digit",
			);
		});

		it("throws for too long account", () => {
			expect(() => formatAccount("014", "12345678901", "standard")).toThrow(
				"Nomor rekening BCA harus 10 digit",
			);
		});

		it("throws with multiple valid lengths in error message", async () => {
			const banksModule = await import("../src/banks");

			const fakeBank = {
				code: "014",
				name: "Bank Central Asia",
				shortName: "BCA",
				swift: "CENAIDJA",
				type: "swasta" as const,
				accountLengths: [10, 13],
			};

			vi.spyOn(banksModule.BANK_MAP, "get").mockReturnValue(fakeBank);

			expect(() => formatAccount("014", "12345", "standard")).toThrow(
				"Nomor rekening BCA harus 10 atau 13 digit",
			);

			vi.restoreAllMocks();
		});
	});
});
