/**
 * Contoh penggunaan bank-idn di Express.js.
 *
 * REST API endpoints untuk lookup bank, validasi, format, dan generate nomor rekening.
 *
 * Jalankan:
 *   npm install express
 *   npx tsx examples/express.ts
 *
 * Test:
 *   curl http://localhost:3000/bank/014
 *   curl http://localhost:3000/validate?bankCode=014&account=1234567890
 *   curl http://localhost:3000/format?bankCode=014&account=1234567890&format=masked
 *   curl http://localhost:3000/generate?bankCode=014
 *   curl http://localhost:3000/search?q=BCA
 */

import express from "express";
import {
	formatAccount,
	generateAccount,
	getBank,
	getBanksByType,
	searchBank,
	validateAccount,
} from "../src";
import type { AccountFormat, BankType } from "../src/types";

const app = express();
const PORT = 3000;

// GET /bank/:code
app.get("/bank/:code", (req, res) => {
	const bank = getBank(req.params.code);
	if (!bank) {
		res.status(404).json({ error: `Kode bank "${req.params.code}" tidak ditemukan` });
		return;
	}
	res.json(bank);
});

// GET /banks?type=bumn
app.get("/banks", (req, res) => {
	const type = req.query.type as string | undefined;
	if (type) {
		const banks = getBanksByType(type as BankType);
		res.json({ count: banks.length, banks });
		return;
	}
	res.status(400).json({ error: "Parameter 'type' wajib diisi" });
});

// GET /search?q=BCA
app.get("/search", (req, res) => {
	const q = req.query.q as string | undefined;
	if (!q) {
		res.status(400).json({ error: "Parameter 'q' wajib diisi" });
		return;
	}
	const results = searchBank(q);
	res.json({ count: results.length, results });
});

// GET /validate?bankCode=014&account=1234567890
app.get("/validate", (req, res) => {
	const { bankCode, account } = req.query;
	if (!bankCode || !account) {
		res.status(400).json({ error: "Parameter 'bankCode' dan 'account' wajib diisi" });
		return;
	}
	res.json(validateAccount(bankCode as string, account as string));
});

// GET /format?bankCode=014&account=1234567890&format=masked
app.get("/format", (req, res) => {
	const { bankCode, account } = req.query;
	const fmt = (req.query.format as AccountFormat) || "standard";
	if (!bankCode || !account) {
		res.status(400).json({ error: "Parameter 'bankCode' dan 'account' wajib diisi" });
		return;
	}
	try {
		const formatted = formatAccount(bankCode as string, account as string, fmt);
		res.json({ formatted });
	} catch (err) {
		res.status(400).json({ error: err instanceof Error ? err.message : String(err) });
	}
});

// GET /generate?bankCode=014 or /generate?type=bumn
app.get("/generate", (req, res) => {
	try {
		const result = generateAccount({
			bankCode: req.query.bankCode as string | undefined,
			type: req.query.type as BankType | undefined,
		});
		res.json(result);
	} catch (err) {
		res.status(400).json({ error: err instanceof Error ? err.message : String(err) });
	}
});

app.listen(PORT, () => {
	console.log(`bank-idn Express server running at http://localhost:${PORT}`);
	console.log("\nEndpoints:");
	console.log("  GET /bank/:code");
	console.log("  GET /banks?type=bumn");
	console.log("  GET /search?q=BCA");
	console.log("  GET /validate?bankCode=014&account=1234567890");
	console.log("  GET /format?bankCode=014&account=1234567890&format=masked");
	console.log("  GET /generate?bankCode=014");
});
