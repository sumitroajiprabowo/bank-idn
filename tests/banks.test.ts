import { describe, expect, it } from "vitest";
import { BANK_MAP, getBank, getBanks, getBanksByType, searchBank } from "../src/banks";
import type { BankType } from "../src/types";

describe("BANK_MAP", () => {
	it("is a ReadonlyMap", () => {
		expect(BANK_MAP).toBeInstanceOf(Map);
	});

	it("has 105 banks", () => {
		expect(BANK_MAP.size).toBe(105);
	});

	it("keys are 3-digit strings", () => {
		for (const code of BANK_MAP.keys()) {
			expect(code).toMatch(/^\d{3}$/);
		}
	});

	it("values have required fields", () => {
		for (const [code, bank] of BANK_MAP) {
			expect(bank.code).toBe(code);
			expect(bank.name).toBeTruthy();
			expect(bank.shortName).toBeTruthy();
			expect(typeof bank.swift === "string" || bank.swift === null).toBe(true);
			expect(["bumn", "swasta", "syariah", "digital", "bpd", "asing"]).toContain(bank.type);
			expect(bank.accountLengths.length).toBeGreaterThan(0);
			for (const len of bank.accountLengths) {
				expect(len).toBeGreaterThan(0);
			}
		}
	});

	it("contains known banks", () => {
		const bri = BANK_MAP.get("002");
		expect(bri).toBeDefined();
		expect(bri?.name).toBe("Bank Rakyat Indonesia");
		expect(bri?.shortName).toBe("BRI");
		expect(bri?.swift).toBe("BRINIDJA");
		expect(bri?.type).toBe("bumn");
		expect(bri?.accountLengths).toEqual([15]);

		const bca = BANK_MAP.get("014");
		expect(bca).toBeDefined();
		expect(bca?.name).toBe("Bank Central Asia");
		expect(bca?.shortName).toBe("BCA");
		expect(bca?.swift).toBe("CENAIDJA");
		expect(bca?.type).toBe("swasta");
		expect(bca?.accountLengths).toEqual([10]);

		const mandiri = BANK_MAP.get("008");
		expect(mandiri).toBeDefined();
		expect(mandiri?.name).toBe("Bank Mandiri");
		expect(mandiri?.shortName).toBe("Mandiri");
		expect(mandiri?.type).toBe("bumn");
		expect(mandiri?.accountLengths).toEqual([13]);
	});

	it("has banks with null swift", () => {
		const bsn = BANK_MAP.get("405");
		expect(bsn).toBeDefined();
		expect(bsn?.swift).toBeNull();
	});
});

describe("getBank", () => {
	it("returns bank for valid code", () => {
		const bank = getBank("014");
		expect(bank).toBeDefined();
		expect(bank?.code).toBe("014");
		expect(bank?.name).toBe("Bank Central Asia");
	});

	it("returns undefined for unknown code", () => {
		expect(getBank("999")).toBeUndefined();
	});

	it("returns undefined for empty string", () => {
		expect(getBank("")).toBeUndefined();
	});
});

describe("getBanks", () => {
	it("returns all banks as tuples", () => {
		const banks = getBanks();
		expect(banks.length).toBe(105);
	});

	it("each tuple has [code, bank] structure", () => {
		const banks = getBanks();
		for (const [code, bank] of banks) {
			expect(typeof code).toBe("string");
			expect(bank.code).toBe(code);
		}
	});
});

describe("getBanksByType", () => {
	it("returns 4 BUMN banks", () => {
		const banks = getBanksByType("bumn");
		expect(banks.length).toBe(4);
		for (const bank of banks) {
			expect(bank.type).toBe("bumn");
		}
	});

	it("returns 39 swasta banks", () => {
		const banks = getBanksByType("swasta");
		expect(banks.length).toBe(39);
		for (const bank of banks) {
			expect(bank.type).toBe("swasta");
		}
	});

	it("returns 9 syariah banks", () => {
		const banks = getBanksByType("syariah");
		expect(banks.length).toBe(9);
		for (const bank of banks) {
			expect(bank.type).toBe("syariah");
		}
	});

	it("returns 14 digital banks", () => {
		const banks = getBanksByType("digital");
		expect(banks.length).toBe(14);
		for (const bank of banks) {
			expect(bank.type).toBe("digital");
		}
	});

	it("returns 26 BPD banks", () => {
		const banks = getBanksByType("bpd");
		expect(banks.length).toBe(26);
		for (const bank of banks) {
			expect(bank.type).toBe("bpd");
		}
	});

	it("returns 13 asing banks", () => {
		const banks = getBanksByType("asing");
		expect(banks.length).toBe(13);
		for (const bank of banks) {
			expect(bank.type).toBe("asing");
		}
	});

	it("sum of all types equals total banks", () => {
		const types: BankType[] = ["bumn", "swasta", "syariah", "digital", "bpd", "asing"];
		const total = types.reduce((sum, t) => sum + getBanksByType(t).length, 0);
		expect(total).toBe(BANK_MAP.size);
	});
});

describe("searchBank", () => {
	it("finds bank by code", () => {
		const results = searchBank("014");
		expect(results.some((b) => b.code === "014")).toBe(true);
	});

	it("finds bank by name (case-insensitive)", () => {
		const results = searchBank("central asia");
		expect(results.some((b) => b.code === "014")).toBe(true);
	});

	it("finds bank by short name", () => {
		const results = searchBank("BCA");
		expect(results.length).toBeGreaterThanOrEqual(1);
		expect(results.some((b) => b.code === "014")).toBe(true);
	});

	it("returns multiple matches", () => {
		const results = searchBank("BCA");
		expect(results.length).toBeGreaterThan(1);
	});

	it("is case-insensitive", () => {
		const upper = searchBank("BRI");
		const lower = searchBank("bri");
		expect(upper.length).toBe(lower.length);
	});

	it("returns empty array for no matches", () => {
		const results = searchBank("xyznonexistent");
		expect(results).toEqual([]);
	});

	it("finds by partial name", () => {
		const results = searchBank("mandiri");
		expect(results.some((b) => b.code === "008")).toBe(true);
	});
});
