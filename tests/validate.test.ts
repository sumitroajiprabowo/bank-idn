import { describe, expect, it, vi } from "vitest";
import { validateAccount } from "../src/validate";

describe("validateAccount", () => {
	describe("valid accounts", () => {
		it("validates BCA 10-digit account", () => {
			const result = validateAccount("014", "1234567890");
			expect(result).toEqual({ valid: true });
		});

		it("validates BRI 15-digit account", () => {
			const result = validateAccount("002", "123456789012345");
			expect(result).toEqual({ valid: true });
		});

		it("validates Mandiri 13-digit account", () => {
			const result = validateAccount("008", "1234567890123");
			expect(result).toEqual({ valid: true });
		});

		it("validates BNI 10-digit account", () => {
			const result = validateAccount("009", "1234567890");
			expect(result).toEqual({ valid: true });
		});

		it("validates BTN 16-digit account", () => {
			const result = validateAccount("200", "1234567890123456");
			expect(result).toEqual({ valid: true });
		});

		it("accepts account with dashes", () => {
			const result = validateAccount("014", "123-456-7890");
			expect(result).toEqual({ valid: true });
		});

		it("accepts account with spaces", () => {
			const result = validateAccount("014", "1234 5678 90");
			expect(result).toEqual({ valid: true });
		});

		it("accepts account with dots", () => {
			const result = validateAccount("014", "123.456.7890");
			expect(result).toEqual({ valid: true });
		});

		it("accepts account with underscores", () => {
			const result = validateAccount("014", "123_456_7890");
			expect(result).toEqual({ valid: true });
		});
	});

	describe("invalid bank code", () => {
		it("rejects non-string bank code", () => {
			const result = validateAccount(14, "1234567890");
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBe("Kode bank harus berupa string");
			}
		});

		it("rejects null bank code", () => {
			const result = validateAccount(null, "1234567890");
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBe("Kode bank harus berupa string");
			}
		});

		it("rejects undefined bank code", () => {
			const result = validateAccount(undefined, "1234567890");
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBe("Kode bank harus berupa string");
			}
		});

		it("rejects empty bank code", () => {
			const result = validateAccount("", "1234567890");
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBe("Kode bank tidak boleh kosong");
			}
		});

		it("rejects unknown bank code", () => {
			const result = validateAccount("999", "1234567890");
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBe('Kode bank "999" tidak terdaftar');
			}
		});
	});

	describe("invalid account number", () => {
		it("rejects non-string account number", () => {
			const result = validateAccount("014", 1234567890);
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBe("Nomor rekening harus berupa string");
			}
		});

		it("rejects null account number", () => {
			const result = validateAccount("014", null);
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBe("Nomor rekening harus berupa string");
			}
		});

		it("rejects undefined account number", () => {
			const result = validateAccount("014", undefined);
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBe("Nomor rekening harus berupa string");
			}
		});

		it("rejects empty account number", () => {
			const result = validateAccount("014", "");
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBe("Nomor rekening tidak boleh kosong");
			}
		});

		it("rejects non-digit characters", () => {
			const result = validateAccount("014", "12345abcde");
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBe("Nomor rekening hanya boleh berisi angka");
			}
		});

		it("rejects wrong length (single valid length)", () => {
			const result = validateAccount("014", "12345");
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBe("Nomor rekening BCA harus 10 digit");
			}
		});

		it("rejects too long account", () => {
			const result = validateAccount("014", "12345678901");
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBe("Nomor rekening BCA harus 10 digit");
			}
		});
	});

	describe("multiple account lengths", () => {
		it("shows multiple valid lengths in error message", async () => {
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

			const result = validateAccount("014", "12345");
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBe("Nomor rekening BCA harus 10 atau 13 digit");
			}

			vi.restoreAllMocks();
		});
	});

	describe("discriminated union", () => {
		it("valid result has no error property", () => {
			const result = validateAccount("014", "1234567890");
			expect(result.valid).toBe(true);
			if (result.valid) {
				expect("error" in result).toBe(false);
			}
		});

		it("invalid result has error property", () => {
			const result = validateAccount("014", "123");
			expect(result.valid).toBe(false);
			if (!result.valid) {
				expect(result.error).toBeTruthy();
			}
		});
	});
});
