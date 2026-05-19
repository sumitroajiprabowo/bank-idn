/**
 * Contoh penggunaan bank-idn di Hono.
 *
 * REST API endpoints untuk lookup bank, validasi, format, dan generate nomor rekening.
 *
 * Jalankan:
 *   npm install hono
 *   npx tsx examples/hono.ts
 *
 * Test:
 *   curl http://localhost:3000/bank/014
 *   curl http://localhost:3000/validate?bankCode=014&account=1234567890
 *   curl http://localhost:3000/format?bankCode=014&account=1234567890&format=masked
 *   curl http://localhost:3000/generate?bankCode=014
 *   curl http://localhost:3000/search?q=BCA
 */

import { serve } from "@hono/node-server";
import { Hono } from "hono";
import {
	formatAccount,
	generateAccount,
	getBank,
	getBanksByType,
	searchBank,
	validateAccount,
} from "../src";
import type { AccountFormat, BankType } from "../src/types";

const app = new Hono();

// GET /bank/:code
app.get("/bank/:code", (c) => {
	const bank = getBank(c.req.param("code"));
	if (!bank) {
		return c.json({ error: `Kode bank "${c.req.param("code")}" tidak ditemukan` }, 404);
	}
	return c.json(bank);
});

// GET /banks?type=bumn
app.get("/banks", (c) => {
	const type = c.req.query("type");
	if (!type) {
		return c.json({ error: "Parameter 'type' wajib diisi" }, 400);
	}
	const banks = getBanksByType(type as BankType);
	return c.json({ count: banks.length, banks });
});

// GET /search?q=BCA
app.get("/search", (c) => {
	const q = c.req.query("q");
	if (!q) {
		return c.json({ error: "Parameter 'q' wajib diisi" }, 400);
	}
	const results = searchBank(q);
	return c.json({ count: results.length, results });
});

// GET /validate?bankCode=014&account=1234567890
app.get("/validate", (c) => {
	const bankCode = c.req.query("bankCode");
	const account = c.req.query("account");
	if (!bankCode || !account) {
		return c.json({ error: "Parameter 'bankCode' dan 'account' wajib diisi" }, 400);
	}
	return c.json(validateAccount(bankCode, account));
});

// GET /format?bankCode=014&account=1234567890&format=masked
app.get("/format", (c) => {
	const bankCode = c.req.query("bankCode");
	const account = c.req.query("account");
	const fmt = (c.req.query("format") as AccountFormat) || "standard";
	if (!bankCode || !account) {
		return c.json({ error: "Parameter 'bankCode' dan 'account' wajib diisi" }, 400);
	}
	try {
		const formatted = formatAccount(bankCode, account, fmt);
		return c.json({ formatted });
	} catch (err) {
		return c.json({ error: err instanceof Error ? err.message : String(err) }, 400);
	}
});

// GET /generate?bankCode=014 or /generate?type=bumn
app.get("/generate", (c) => {
	try {
		const result = generateAccount({
			bankCode: c.req.query("bankCode"),
			type: c.req.query("type") as BankType | undefined,
		});
		return c.json(result);
	} catch (err) {
		return c.json({ error: err instanceof Error ? err.message : String(err) }, 400);
	}
});

serve({ fetch: app.fetch, port: 3000 }, (info) => {
	console.log(`bank-idn Hono server running at http://localhost:${info.port}`);
});
