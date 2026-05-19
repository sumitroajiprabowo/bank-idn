/**
 * Internal utility functions.
 *
 * @internal
 */

/**
 * Strip common separators from account number input.
 *
 * Removes: spaces, dashes, dots, and underscores.
 */
export function sanitize(input: string): string {
	return input.replace(/[\s\-._]/g, "");
}
