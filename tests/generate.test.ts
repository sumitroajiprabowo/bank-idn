import { describe, expect, it, vi } from "vitest";
import { BANK_MAP } from "../src/banks";
import { generateAccount } from "../src/generate";

describe("generateAccount", () => {
	describe("full random", () => {
		it("returns bankCode and accountNumber", () => {
			const result = generateAccount();
			expect(result).toHaveProperty("bankCode");
			expect(result).toHaveProperty("accountNumber");
		});

		it("returns a valid bank code", () => {
			const result = generateAccount();
			expect(BANK_MAP.has(result.bankCode)).toBe(true);
		});

		it("returns digits-only account number", () => {
			const result = generateAccount();
			expect(result.accountNumber).toMatch(/^\d+$/);
		});

		it("returns correct length for bank", () => {
			for (let i = 0; i < 20; i++) {
				const result = generateAccount();
				const bank = BANK_MAP.get(result.bankCode);
				expect(bank).toBeDefined();
				expect(bank?.accountLengths).toContain(result.accountNumber.length);
			}
		});
	});

	describe("with bankCode", () => {
		it("generates account for BCA", () => {
			const result = generateAccount({ bankCode: "014" });
			expect(result.bankCode).toBe("014");
			expect(result.accountNumber.length).toBe(10);
			expect(result.accountNumber).toMatch(/^\d{10}$/);
		});

		it("generates account for BRI", () => {
			const result = generateAccount({ bankCode: "002" });
			expect(result.bankCode).toBe("002");
			expect(result.accountNumber.length).toBe(15);
		});

		it("generates account for Mandiri", () => {
			const result = generateAccount({ bankCode: "008" });
			expect(result.bankCode).toBe("008");
			expect(result.accountNumber.length).toBe(13);
		});

		it("generates account for BTN", () => {
			const result = generateAccount({ bankCode: "200" });
			expect(result.bankCode).toBe("200");
			expect(result.accountNumber.length).toBe(16);
		});

		it("throws for unknown bank code", () => {
			expect(() => generateAccount({ bankCode: "999" })).toThrow('Kode bank "999" tidak terdaftar');
		});
	});

	describe("with type", () => {
		it("generates account for bumn bank", () => {
			const result = generateAccount({ type: "bumn" });
			const bank = BANK_MAP.get(result.bankCode);
			expect(bank).toBeDefined();
			expect(bank?.type).toBe("bumn");
		});

		it("generates account for swasta bank", () => {
			const result = generateAccount({ type: "swasta" });
			const bank = BANK_MAP.get(result.bankCode);
			expect(bank?.type).toBe("swasta");
		});

		it("generates account for syariah bank", () => {
			const result = generateAccount({ type: "syariah" });
			const bank = BANK_MAP.get(result.bankCode);
			expect(bank?.type).toBe("syariah");
		});

		it("generates account for digital bank", () => {
			const result = generateAccount({ type: "digital" });
			const bank = BANK_MAP.get(result.bankCode);
			expect(bank?.type).toBe("digital");
		});

		it("generates account for bpd bank", () => {
			const result = generateAccount({ type: "bpd" });
			const bank = BANK_MAP.get(result.bankCode);
			expect(bank?.type).toBe("bpd");
		});

		it("generates account for asing bank", () => {
			const result = generateAccount({ type: "asing" });
			const bank = BANK_MAP.get(result.bankCode);
			expect(bank?.type).toBe("asing");
		});
	});

	describe("with bankCode and type", () => {
		it("generates when bankCode matches type", () => {
			const result = generateAccount({ bankCode: "014", type: "swasta" });
			expect(result.bankCode).toBe("014");
		});

		it("throws when bankCode conflicts with type", () => {
			expect(() => generateAccount({ bankCode: "014", type: "bumn" })).toThrow(
				'Kode bank "014" bukan tipe "bumn"',
			);
		});
	});

	describe("edge cases", () => {
		it("throws for empty type with no banks", async () => {
			const banksModule = await import("../src/banks");
			vi.spyOn(banksModule, "getBanksByType").mockReturnValue([]);

			expect(() => generateAccount({ type: "bumn" })).toThrow('Tipe bank "bumn" tidak ditemukan');

			vi.restoreAllMocks();
		});

		it("throws when selected code not found in map after validation", async () => {
			const banksModule = await import("../src/banks");

			// has() returns true so bankCode passes validation (line 79),
			// but get() returns undefined to trigger the defensive check (line 104)
			vi.spyOn(banksModule.BANK_MAP, "has").mockReturnValue(true);
			vi.spyOn(banksModule.BANK_MAP, "get").mockReturnValue(undefined);

			try {
				expect(() => generateAccount({ bankCode: "014" })).toThrow(
					'Kode bank "014" tidak terdaftar',
				);
			} finally {
				vi.restoreAllMocks();
			}
		});
	});

	describe("randomness", () => {
		it("generates different account numbers", () => {
			const results = new Set<string>();
			for (let i = 0; i < 50; i++) {
				const result = generateAccount({ bankCode: "014" });
				results.add(result.accountNumber);
			}
			// Should have at least some variety
			expect(results.size).toBeGreaterThan(1);
		});
	});
});
