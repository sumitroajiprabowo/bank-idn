/**
 * Type definitions for bank-idn.
 *
 * Provides interfaces for Indonesian bank data, account validation,
 * formatting, and generation.
 *
 * @module types
 */

/**
 * Bank category classification.
 *
 * @since 1.0.0
 */
export type BankType = "bumn" | "swasta" | "syariah" | "digital" | "bpd" | "asing";

/**
 * Account number display format.
 *
 * - `standard` — grouped with dashes (e.g. `"123-456-7890"`)
 * - `masked` — last 4 digits visible (e.g. `"******7890"`)
 * - `spaced` — grouped with spaces (e.g. `"1234 5678 90"`)
 * - `compact` — raw digits (e.g. `"1234567890"`)
 *
 * @since 1.0.0
 */
export type AccountFormat = "standard" | "masked" | "spaced" | "compact";

/**
 * Indonesian bank information.
 *
 * @example
 * ```typescript
 * const bank: Bank = {
 *   code: "014",
 *   name: "Bank Central Asia",
 *   shortName: "BCA",
 *   swift: "CENAIDJA",
 *   type: "swasta",
 *   accountLengths: [10],
 * };
 * ```
 *
 * @since 1.0.0
 */
export interface Bank {
	/** BI 3-digit bank code (e.g. `"014"`) */
	code: string;
	/** Full official bank name */
	name: string;
	/** Common short name / abbreviation */
	shortName: string;
	/** SWIFT/BIC code, or `null` if not available */
	swift: string | null;
	/** Bank category */
	type: BankType;
	/** Valid account number lengths for this bank */
	accountLengths: readonly number[];
}

/**
 * Valid account validation result.
 *
 * @since 1.0.0
 */
export interface ValidationValid {
	/** Always `true` — use for narrowing discriminated union */
	valid: true;
}

/**
 * Invalid account validation result.
 *
 * @since 1.0.0
 */
export interface ValidationInvalid {
	/** Always `false` — use for narrowing discriminated union */
	valid: false;
	/** Error message in Indonesian */
	error: string;
}

/**
 * Discriminated union for account validation.
 *
 * @example
 * ```typescript
 * const result = validateAccount("014", "1234567890");
 * if (result.valid) {
 *   console.log("Valid!");
 * } else {
 *   console.log(result.error);
 * }
 * ```
 *
 * @since 1.0.0
 */
export type ValidationResult = ValidationValid | ValidationInvalid;

/**
 * Options for generating a random account number.
 *
 * @example
 * ```typescript
 * generateAccount();                           // random bank + number
 * generateAccount({ bankCode: "014" });        // BCA account
 * generateAccount({ type: "bumn" });           // random BUMN bank
 * ```
 *
 * @since 1.0.0
 */
export interface GenerateOptions {
	/** Specific bank code to generate for */
	bankCode?: string;
	/** Generate for a random bank of this type */
	type?: BankType;
}

/**
 * Result of account generation.
 *
 * @since 1.0.0
 */
export interface GenerateResult {
	/** Bank code used */
	bankCode: string;
	/** Generated account number */
	accountNumber: string;
}
