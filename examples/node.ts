/**
 * Contoh penggunaan bank-idn di Node.js / TypeScript.
 *
 * Mendemonstrasikan semua fitur utama:
 * - getBank() — lookup informasi bank
 * - getBanksByType() — filter bank per kategori
 * - searchBank() — cari bank
 * - validateAccount() — validasi nomor rekening
 * - formatAccount() — format nomor rekening
 * - generateAccount() — generate nomor untuk testing
 *
 * Jalankan:
 *   npx tsx examples/node.ts
 */

import {
	formatAccount,
	generateAccount,
	getBank,
	getBanks,
	getBanksByType,
	searchBank,
	validateAccount,
} from "../src";

// ============================================================
// 1. Lookup Bank
// ============================================================
console.log("=== Lookup Bank ===\n");

const bca = getBank("014");
if (bca) {
	console.log("Kode:     ", bca.code);
	console.log("Nama:     ", bca.name);
	console.log("Singkatan:", bca.shortName);
	console.log("SWIFT:    ", bca.swift);
	console.log("Tipe:     ", bca.type);
	console.log("Panjang:  ", bca.accountLengths);
}

console.log("\nBank tidak ditemukan:", getBank("999"));

// ============================================================
// 2. Daftar Bank per Kategori
// ============================================================
console.log("\n=== Bank per Kategori ===\n");

const types = ["bumn", "swasta", "syariah", "digital", "bpd", "asing"] as const;
for (const type of types) {
	const banks = getBanksByType(type);
	const names = banks.map((b) => b.shortName).join(", ");
	console.log(`${type.toUpperCase()} (${banks.length}): ${names}`);
}

console.log("\nTotal bank:", getBanks().length);

// ============================================================
// 3. Cari Bank
// ============================================================
console.log("\n=== Cari Bank ===\n");

console.log('Cari "BCA":');
for (const bank of searchBank("BCA")) {
	console.log(`  ${bank.code} — ${bank.name} (${bank.shortName})`);
}

console.log('\nCari "mandiri":');
for (const bank of searchBank("mandiri")) {
	console.log(`  ${bank.code} — ${bank.name} (${bank.shortName})`);
}

console.log('\nCari "xyznonexistent":', searchBank("xyznonexistent"));

// ============================================================
// 4. Validasi Nomor Rekening
// ============================================================
console.log("\n=== Validasi Nomor Rekening ===\n");

// Valid
console.log("BCA valid:    ", validateAccount("014", "1234567890"));
console.log("BRI valid:    ", validateAccount("002", "123456789012345"));
console.log("Mandiri valid:", validateAccount("008", "1234567890123"));
console.log("Dengan dash:  ", validateAccount("014", "123-456-7890"));

// Berbagai error
const errors = [
	{ bankCode: 14 as unknown as string, account: "1234567890", desc: "Kode bank bukan string" },
	{ bankCode: "", account: "1234567890", desc: "Kode bank kosong" },
	{ bankCode: "999", account: "1234567890", desc: "Kode bank tidak terdaftar" },
	{ bankCode: "014", account: 1234567890 as unknown as string, desc: "Rekening bukan string" },
	{ bankCode: "014", account: "", desc: "Rekening kosong" },
	{ bankCode: "014", account: "12345abcde", desc: "Mengandung huruf" },
	{ bankCode: "014", account: "12345", desc: "Panjang salah" },
];

for (const { bankCode, account, desc } of errors) {
	const result = validateAccount(bankCode, account);
	if (!result.valid) {
		console.log(`${desc}: "${result.error}"`);
	}
}

// ============================================================
// 5. Format Nomor Rekening
// ============================================================
console.log("\n=== Format Nomor Rekening ===\n");

const nomor = "1234567890";
console.log("Input:   ", nomor);
console.log("Standard:", formatAccount("014", nomor, "standard"));
console.log("Masked:  ", formatAccount("014", nomor, "masked"));
console.log("Spaced:  ", formatAccount("014", nomor, "spaced"));
console.log("Compact: ", formatAccount("014", nomor, "compact"));
console.log("Default: ", formatAccount("014", nomor));

console.log("\nDari input ber-separator:");
console.log("  Input:   123-456-7890");
console.log("  Compact:", formatAccount("014", "123-456-7890", "compact"));

// ============================================================
// 6. Generate Nomor Rekening
// ============================================================
console.log("\n=== Generate Nomor Rekening ===\n");

console.log("Random:   ", generateAccount());
console.log("BCA:      ", generateAccount({ bankCode: "014" }));
console.log("BRI:      ", generateAccount({ bankCode: "002" }));
console.log("Mandiri:  ", generateAccount({ bankCode: "008" }));
console.log("Tipe BUMN:", generateAccount({ type: "bumn" }));
console.log("Tipe Asing:", generateAccount({ type: "asing" }));

// ============================================================
// 7. Roundtrip: Generate → Validate → Format
// ============================================================
console.log("\n=== Roundtrip Test ===\n");

for (let i = 0; i < 5; i++) {
	const { bankCode, accountNumber } = generateAccount();
	const bank = getBank(bankCode);
	const valid = validateAccount(bankCode, accountNumber);
	const masked = formatAccount(bankCode, accountNumber, "masked");

	if (valid.valid && bank) {
		console.log(`  ${bank.shortName} (${bankCode}): ${accountNumber} → ${masked}`);
	}
}

// ============================================================
// 8. Batch Validation
// ============================================================
console.log("\n=== Batch Validation ===\n");

const accounts = [
	{ bankCode: "014", account: "1234567890" },
	{ bankCode: "002", account: "123456789012345" },
	{ bankCode: "014", account: "123-456-7890" },
	{ bankCode: "999", account: "1234567890" },
	{ bankCode: "014", account: "12345" },
	{ bankCode: "014", account: "12345abcde" },
];

let validCount = 0;
let invalidCount = 0;

for (const { bankCode, account } of accounts) {
	const result = validateAccount(bankCode, account);
	if (result.valid) {
		validCount++;
	} else {
		invalidCount++;
		console.log(`  ❌ ${bankCode}/${account}: ${result.error}`);
	}
}

console.log(
	`\nTotal: ${validCount} valid, ${invalidCount} invalid dari ${accounts.length} rekening`,
);
