/**
 * Account number generator module.
 *
 * Generates valid Indonesian bank account numbers for testing,
 * seeding, or demo purposes.
 *
 * Generated numbers are structurally valid but are NOT real accounts.
 *
 * @module generate
 *
 * @example
 * ```typescript
 * import { generateAccount } from 'bank-idn/generate';
 *
 * generateAccount();                      // random bank + number
 * generateAccount({ bankCode: "014" });   // BCA account
 * generateAccount({ type: "bumn" });      // random BUMN bank
 * ```
 */

import { BANK_MAP, getBanksByType } from "./banks";
import type { GenerateOptions, GenerateResult } from "./types";

/**
 * All registered bank codes, cached as array for random selection.
 */
const ALL_CODES: string[] = [...BANK_MAP.keys()];

/**
 * Generate a random integer in the inclusive range [min, max].
 */
function randomInt(min: number, max: number): number {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Pick a random element from a non-empty array.
 * Caller must ensure the array is non-empty.
 */
function pickRandom<T>(arr: readonly T[]): T {
	return arr[randomInt(0, arr.length - 1)] as T;
}

/**
 * Generate a valid Indonesian bank account number for testing purposes.
 *
 * All parameters are optional — unspecified values are randomized.
 *
 * @param options - Generation options
 * @returns Object with `bankCode` and `accountNumber`
 * @throws {Error} If `bankCode` is not recognized
 * @throws {Error} If `type` has no registered banks
 * @throws {Error} If both `bankCode` and `type` are specified and conflict
 *
 * @example
 * ```typescript
 * // Full random
 * generateAccount();
 * // { bankCode: "014", accountNumber: "8234561290" }
 *
 * // Specific bank
 * generateAccount({ bankCode: "014" });
 * // { bankCode: "014", accountNumber: "5678901234" }
 *
 * // Random bank of a type
 * generateAccount({ type: "bumn" });
 * // { bankCode: "002", accountNumber: "123456789012345" }
 * ```
 *
 * @since 1.0.0
 */
export function generateAccount(options: GenerateOptions = {}): GenerateResult {
	const { bankCode, type } = options;

	let selectedCode: string;

	if (bankCode !== undefined) {
		// Validate bank code exists
		if (!BANK_MAP.has(bankCode)) {
			throw new Error(`Kode bank "${bankCode}" tidak terdaftar`);
		}

		// If type is also specified, verify consistency
		if (type !== undefined) {
			const bank = BANK_MAP.get(bankCode);
			if (bank && bank.type !== type) {
				throw new Error(`Kode bank "${bankCode}" bukan tipe "${type}"`);
			}
		}

		selectedCode = bankCode;
	} else if (type !== undefined) {
		const banks = getBanksByType(type);
		if (banks.length === 0) {
			throw new Error(`Tipe bank "${type}" tidak ditemukan`);
		}
		selectedCode = pickRandom(banks).code;
	} else {
		// Full random
		selectedCode = pickRandom(ALL_CODES);
	}

	const bank = BANK_MAP.get(selectedCode);
	if (!bank) {
		throw new Error(`Kode bank "${selectedCode}" tidak terdaftar`);
	}

	// Pick a random valid length for this bank
	const length = pickRandom(bank.accountLengths);

	// Generate random digits
	let accountNumber = "";
	for (let i = 0; i < length; i++) {
		accountNumber += String(randomInt(0, 9));
	}

	return { bankCode: selectedCode, accountNumber };
}
