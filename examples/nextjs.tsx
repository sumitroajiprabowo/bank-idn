/**
 * Contoh penggunaan bank-idn di Next.js (App Router).
 *
 * Server component + client component untuk validasi rekening bank Indonesia.
 *
 * File: app/bank/page.tsx
 */

"use client";

import { useState, useTransition } from "react";
import {
	formatAccount,
	getBank,
	searchBank,
	validateAccount,
} from "bank-idn";
import type { AccountFormat, Bank, ValidationResult } from "bank-idn/types";

export default function BankPage() {
	const [bankCode, setBankCode] = useState("");
	const [accountNumber, setAccountNumber] = useState("");
	const [format, setFormat] = useState<AccountFormat>("masked");
	const [result, setResult] = useState<ValidationResult | null>(null);
	const [formatted, setFormatted] = useState("");
	const [bank, setBank] = useState<Bank | undefined>(undefined);
	const [searchQuery, setSearchQuery] = useState("");
	const [searchResults, setSearchResults] = useState<Bank[]>([]);
	const [isPending, startTransition] = useTransition();

	function handleSearch(query: string) {
		setSearchQuery(query);
		startTransition(() => {
			if (query.length >= 2) {
				setSearchResults(searchBank(query));
			} else {
				setSearchResults([]);
			}
		});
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
		<main className="max-w-md mx-auto p-6">
			<h1 className="text-2xl font-bold mb-6">Validasi Rekening Bank</h1>

			{/* Search */}
			<div className="mb-4">
				<label htmlFor="search" className="block text-sm font-medium">
					Cari Bank
				</label>
				<input
					id="search"
					type="text"
					value={searchQuery}
					onChange={(e) => handleSearch(e.target.value)}
					placeholder='Ketik nama bank, misal "BCA"'
					className="mt-1 block w-full rounded border px-3 py-2"
				/>
				{searchResults.length > 0 && (
					<ul className="border rounded mt-1 max-h-48 overflow-auto">
						{searchResults.map((b) => (
							<li
								key={b.code}
								onClick={() => selectBank(b)}
								onKeyDown={(e) => e.key === "Enter" && selectBank(b)}
								className="px-3 py-2 hover:bg-gray-100 cursor-pointer border-b last:border-b-0"
							>
								{b.code} — {b.name} ({b.shortName})
							</li>
						))}
					</ul>
				)}
			</div>

			{/* Bank code */}
			<div className="mb-4">
				<label htmlFor="bankCode" className="block text-sm font-medium">
					Kode Bank
				</label>
				<input
					id="bankCode"
					type="text"
					value={bankCode}
					onChange={(e) => {
						setBankCode(e.target.value);
						setBank(getBank(e.target.value) ?? undefined);
						setResult(null);
					}}
					placeholder="014"
					maxLength={3}
					className="mt-1 block w-full rounded border px-3 py-2"
				/>
				{bank && (
					<p className="text-sm text-gray-500 mt-1">
						{bank.name} ({bank.shortName}) — {bank.accountLengths.join("/")} digit
					</p>
				)}
			</div>

			{/* Account number */}
			<div className="mb-4">
				<label htmlFor="account" className="block text-sm font-medium">
					Nomor Rekening
				</label>
				<input
					id="account"
					type="text"
					value={accountNumber}
					onChange={(e) => setAccountNumber(e.target.value)}
					placeholder="1234567890"
					className="mt-1 block w-full rounded border px-3 py-2"
				/>
			</div>

			{/* Format */}
			<div className="mb-4">
				<label htmlFor="format" className="block text-sm font-medium">
					Format Output
				</label>
				<select
					id="format"
					value={format}
					onChange={(e) => setFormat(e.target.value as AccountFormat)}
					className="mt-1 block w-full rounded border px-3 py-2"
				>
					<option value="standard">Standard (123-456-7890)</option>
					<option value="masked">Masked (******7890)</option>
					<option value="spaced">Spaced (1234 5678 90)</option>
					<option value="compact">Compact (1234567890)</option>
				</select>
			</div>

			<button
				onClick={handleValidate}
				className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
			>
				Validasi
			</button>

			{/* Result */}
			{result && (
				<div
					className={`mt-4 p-4 rounded ${result.valid ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"} border`}
				>
					{result.valid ? (
						<>
							<p className="font-semibold text-green-800">✅ Valid</p>
							{formatted && (
								<p className="mt-1 text-green-700">
									Formatted: <code className="bg-green-100 px-2 py-1 rounded">{formatted}</code>
								</p>
							)}
						</>
					) : (
						<>
							<p className="font-semibold text-red-800">❌ Invalid</p>
							<p className="mt-1 text-red-700">{result.error}</p>
						</>
					)}
				</div>
			)}
		</main>
	);
}
