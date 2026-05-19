/**
 * Account number validation module.
 *
 * Validates Indonesian bank account numbers against bank-specific
 * length rules.
 *
 * @module validate
 *
 * @example
 * ```typescript
 * import { validateAccount } from 'bank-idn/validate';
 *
 * validateAccount("014", "1234567890");  // { valid: true }
 * validateAccount("014", "123");         // { valid: false, error: "..." }
 * ```
 */

import { BANK_MAP } from "./banks";
import type { ValidationResult } from "./types";
import { sanitize } from "./utils";

/**
 * Validate an account number for a specific bank.
 *
 * Checks:
 * 1. Bank code is a string and not empty
 * 2. Bank code exists in database
 * 3. Account number is a string and not empty
 * 4. Account number contains only digits (after sanitizing)
 * 5. Account number length matches bank requirements
 *
 * @param bankCode - 3-digit BI bank code
 * @param accountNumber - Account number to validate
 * @returns Validation result
 *
 * @example
 * ```typescript
 * validateAccount("014", "1234567890");
 * // { valid: true }
 *
 * validateAccount("014", "123");
 * // { valid: false, error: "Nomor rekening BCA harus 10 digit" }
 *
 * validateAccount("002", "123456789012345");
 * // { valid: true } — BRI uses 15-digit accounts
 * ```
 *
 * @since 1.0.0
 */
export function validateAccount(bankCode: unknown, accountNumber: unknown): ValidationResult {
	// Validate bank code type
	if (typeof bankCode !== "string") {
		return { valid: false, error: "Kode bank harus berupa string" };
	}

	if (bankCode.length === 0) {
		return { valid: false, error: "Kode bank tidak boleh kosong" };
	}

	// Look up bank
	const bank = BANK_MAP.get(bankCode);
	if (!bank) {
		return { valid: false, error: `Kode bank "${bankCode}" tidak terdaftar` };
	}

	// Validate account number type
	if (typeof accountNumber !== "string") {
		return { valid: false, error: "Nomor rekening harus berupa string" };
	}

	if (accountNumber.length === 0) {
		return { valid: false, error: "Nomor rekening tidak boleh kosong" };
	}

	// Sanitize and check digits
	const cleaned = sanitize(accountNumber);

	if (!/^\d+$/.test(cleaned)) {
		return { valid: false, error: "Nomor rekening hanya boleh berisi angka" };
	}

	// Check account length
	const { accountLengths, shortName } = bank;
	if (!accountLengths.includes(cleaned.length)) {
		if (accountLengths.length === 1) {
			return {
				valid: false,
				error: `Nomor rekening ${shortName} harus ${accountLengths[0]} digit`,
			};
		}
		return {
			valid: false,
			error: `Nomor rekening ${shortName} harus ${accountLengths.join(" atau ")} digit`,
		};
	}

	return { valid: true };
}
