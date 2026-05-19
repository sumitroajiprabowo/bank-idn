/**
 * Account number formatting module.
 *
 * Formats Indonesian bank account numbers into various display formats.
 *
 * @module format
 *
 * @example
 * ```typescript
 * import { formatAccount } from 'bank-idn/format';
 *
 * formatAccount("014", "1234567890", "standard"); // "123-456-7890"
 * formatAccount("014", "1234567890", "masked");   // "******7890"
 * formatAccount("014", "1234567890", "spaced");   // "1234 5678 90"
 * ```
 */

import { BANK_MAP } from "./banks";
import type { AccountFormat } from "./types";
import { sanitize } from "./utils";

/**
 * Format an account number into the requested display format.
 *
 * @param bankCode - 3-digit BI bank code
 * @param accountNumber - Account number to format
 * @param format - Output format (default: `"standard"`)
 * @returns Formatted account number string
 * @throws {Error} If bank code is not registered
 * @throws {Error} If account number is invalid
 *
 * @example
 * ```typescript
 * formatAccount("014", "1234567890", "standard"); // "123-456-7890"
 * formatAccount("014", "1234567890", "masked");   // "******7890"
 * formatAccount("014", "1234567890", "spaced");   // "1234 5678 90"
 * formatAccount("014", "1234567890", "compact");  // "1234567890"
 *
 * // With separators in input
 * formatAccount("014", "123-456-7890", "compact"); // "1234567890"
 * ```
 *
 * @since 1.0.0
 */
export function formatAccount(
	bankCode: string,
	accountNumber: string,
	format: AccountFormat = "standard",
): string {
	const bank = BANK_MAP.get(bankCode);
	if (!bank) {
		throw new Error(`Kode bank "${bankCode}" tidak terdaftar`);
	}

	const cleaned = sanitize(accountNumber);

	if (!/^\d+$/.test(cleaned)) {
		throw new Error("Nomor rekening hanya boleh berisi angka");
	}

	if (!bank.accountLengths.includes(cleaned.length)) {
		if (bank.accountLengths.length === 1) {
			throw new Error(`Nomor rekening ${bank.shortName} harus ${bank.accountLengths[0]} digit`);
		}
		throw new Error(
			`Nomor rekening ${bank.shortName} harus ${bank.accountLengths.join(" atau ")} digit`,
		);
	}

	return applyFormat(cleaned, format);
}

/**
 * Apply the requested display format to a cleaned account number.
 */
function applyFormat(digits: string, format: AccountFormat): string {
	switch (format) {
		case "compact":
			return digits;

		case "masked": {
			const visible = digits.slice(-4);
			const masked = "*".repeat(digits.length - 4);
			return masked + visible;
		}

		case "spaced": {
			const chunks: string[] = [];
			for (let i = 0; i < digits.length; i += 4) {
				chunks.push(digits.slice(i, i + 4));
			}
			return chunks.join(" ");
		}

		case "standard": {
			const chunks: string[] = [];
			for (let i = 0; i < digits.length; i += 3) {
				chunks.push(digits.slice(i, i + 3));
			}
			return chunks.join("-");
		}
	}
}
