/**
 * Contoh penggunaan bank-idn di React.
 *
 * Komponen form untuk validasi dan format nomor rekening bank Indonesia.
 *
 * Penggunaan:
 *   <BankAccountForm />
 */

import { useState } from "react";
import {
	formatAccount,
	getBank,
	searchBank,
	validateAccount,
} from "bank-idn";
import type { AccountFormat, Bank, ValidationResult } from "bank-idn/types";

export function BankAccountForm() {
	const [bankCode, setBankCode] = useState("");
	const [accountNumber, setAccountNumber] = useState("");
	const [format, setFormat] = useState<AccountFormat>("standard");
	const [result, setResult] = useState<ValidationResult | null>(null);
	const [formatted, setFormatted] = useState("");
	const [bank, setBank] = useState<Bank | undefined>(undefined);
	const [searchResults, setSearchResults] = useState<Bank[]>([]);
	const [searchQuery, setSearchQuery] = useState("");

	function handleBankCodeChange(code: string) {
		setBankCode(code);
		setBank(getBank(code) ?? undefined);
		setResult(null);
		setFormatted("");
	}

	function handleSearch(query: string) {
		setSearchQuery(query);
		if (query.length >= 2) {
			setSearchResults(searchBank(query));
		} else {
			setSearchResults([]);
		}
	}

	function selectBank(b: Bank) {
		setBankCode(b.code);
		setBank(b);
		setSearchQuery("");
		setSearchResults([]);
	}

	function handleValidate() {
		const validation = validateAccount(bankCode, accountNumber);
		setResult(validation);
		if (validation.valid) {
			try {
				setFormatted(formatAccount(bankCode, accountNumber, format));
			} catch {
				setFormatted("");
			}
		} else {
			setFormatted("");
		}
	}

	return (
		<div style={{ maxWidth: 480, margin: "0 auto", padding: 24 }}>
			<h2>Validasi Rekening Bank Indonesia</h2>

			{/* Search bank */}
			<div style={{ marginBottom: 16 }}>
				<label htmlFor="search">Cari Bank:</label>
				<input
					id="search"
					type="text"
					value={searchQuery}
					onChange={(e) => handleSearch(e.target.value)}
					placeholder='Ketik nama bank, misal "BCA"'
					style={{ width: "100%", padding: 8, marginTop: 4 }}
				/>
				{searchResults.length > 0 && (
					<ul style={{ border: "1px solid #ccc", margin: 0, padding: 0, listStyle: "none" }}>
						{searchResults.map((b) => (
							<li
								key={b.code}
								onClick={() => selectBank(b)}
								onKeyDown={(e) => e.key === "Enter" && selectBank(b)}
								style={{ padding: 8, cursor: "pointer", borderBottom: "1px solid #eee" }}
							>
								{b.code} — {b.name} ({b.shortName})
							</li>
						))}
					</ul>
				)}
			</div>

			{/* Bank code */}
			<div style={{ marginBottom: 16 }}>
				<label htmlFor="bankCode">Kode Bank:</label>
				<input
					id="bankCode"
					type="text"
					value={bankCode}
					onChange={(e) => handleBankCodeChange(e.target.value)}
					placeholder="014"
					maxLength={3}
					style={{ width: "100%", padding: 8, marginTop: 4 }}
				/>
				{bank && (
					<small style={{ color: "#666" }}>
						{bank.name} ({bank.shortName}) — {bank.accountLengths.join("/")} digit
					</small>
				)}
			</div>

			{/* Account number */}
			<div style={{ marginBottom: 16 }}>
				<label htmlFor="account">Nomor Rekening:</label>
				<input
					id="account"
					type="text"
					value={accountNumber}
					onChange={(e) => setAccountNumber(e.target.value)}
					placeholder="1234567890"
					style={{ width: "100%", padding: 8, marginTop: 4 }}
				/>
			</div>

			{/* Format selector */}
			<div style={{ marginBottom: 16 }}>
				<label htmlFor="format">Format:</label>
				<select
					id="format"
					value={format}
					onChange={(e) => setFormat(e.target.value as AccountFormat)}
					style={{ width: "100%", padding: 8, marginTop: 4 }}
				>
					<option value="standard">Standard (123-456-7890)</option>
					<option value="masked">Masked (******7890)</option>
					<option value="spaced">Spaced (1234 5678 90)</option>
					<option value="compact">Compact (1234567890)</option>
				</select>
			</div>

			<button onClick={handleValidate} style={{ padding: "8px 24px" }}>
				Validasi
			</button>

			{/* Result */}
			{result && (
				<div
					style={{
						marginTop: 16,
						padding: 12,
						background: result.valid ? "#e6ffe6" : "#ffe6e6",
						borderRadius: 4,
					}}
				>
					{result.valid ? (
						<>
							<strong>✅ Valid</strong>
							{formatted && <p>Formatted: <code>{formatted}</code></p>}
						</>
					) : (
						<>
							<strong>❌ Invalid</strong>
							<p>{result.error}</p>
						</>
					)}
				</div>
			)}
		</div>
	);
}
