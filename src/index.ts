/**
 * bank-idn — Indonesian bank code database, account validator, formatter,
 * and generator.
 *
 * @packageDocumentation
 *
 * @example
 * ```typescript
 * import {
 *   getBank,
 *   validateAccount,
 *   formatAccount,
 *   generateAccount,
 * } from 'bank-idn';
 *
 * getBank("014");
 * // { code: "014", name: "Bank Central Asia", shortName: "BCA", ... }
 *
 * validateAccount("014", "1234567890");
 * // { valid: true }
 *
 * formatAccount("014", "1234567890", "masked");
 * // "******7890"
 *
 * generateAccount({ bankCode: "014" });
 * // { bankCode: "014", accountNumber: "8234561290" }
 * ```
 */

export { BANK_MAP, getBank, getBanks, getBanksByType, searchBank } from "./banks";
export { formatAccount } from "./format";
export { generateAccount } from "./generate";
export type {
	AccountFormat,
	Bank,
	BankType,
	GenerateOptions,
	GenerateResult,
	ValidationInvalid,
	ValidationResult,
	ValidationValid,
} from "./types";
export { validateAccount } from "./validate";
