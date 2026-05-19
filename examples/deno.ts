/**
 * Contoh penggunaan bank-idn di Deno.
 *
 * Deno-native HTTP server untuk lookup bank, validasi, format, dan generate nomor rekening.
 *
 * Jalankan:
 *   deno run --allow-net examples/deno.ts
 *
 * Test:
 *   curl http://localhost:3000/bank/014
 *   curl http://localhost:3000/validate?bankCode=014&account=1234567890
 *   curl http://localhost:3000/format?bankCode=014&account=1234567890&format=masked
 *   curl http://localhost:3000/generate?bankCode=014
 *   curl http://localhost:3000/search?q=BCA
 */

import {
	formatAccount,
	generateAccount,
	getBank,
	getBanksByType,
	searchBank,
	validateAccount,
} from "../src/index.ts";
import type { AccountFormat, BankType } from "../src/types.ts";

function json(data: unknown, status = 200): Response {
	return new Response(JSON.stringify(data), {
		status,
		headers: { "Content-Type": "application/json" },
	});
}

Deno.serve({ port: 3000 }, (req: Request) => {
	const url = new URL(req.url);
	const path = url.pathname;

	// GET /bank/:code
	const bankMatch = path.match(/^\/bank\/(\d{3})$/);
	if (bankMatch) {
		const bank = getBank(bankMatch[1] as string);
		if (!bank) {
			return json({ error: `Kode bank "${bankMatch[1]}" tidak ditemukan` }, 404);
		}
		return json(bank);
	}

	// GET /banks?type=bumn
	if (path === "/banks") {
		const type = url.searchParams.get("type");
		if (!type) {
			return json({ error: "Parameter 'type' wajib diisi" }, 400);
		}
		const banks = getBanksByType(type as BankType);
		return json({ count: banks.length, banks });
	}

	// GET /search?q=BCA
	if (path === "/search") {
		const q = url.searchParams.get("q");
		if (!q) {
			return json({ error: "Parameter 'q' wajib diisi" }, 400);
		}
		const results = searchBank(q);
		return json({ count: results.length, results });
	}

	// GET /validate?bankCode=014&account=1234567890
	if (path === "/validate") {
		const bankCode = url.searchParams.get("bankCode");
		const account = url.searchParams.get("account");
		if (!bankCode || !account) {
			return json({ error: "Parameter 'bankCode' dan 'account' wajib diisi" }, 400);
		}
		return json(validateAccount(bankCode, account));
	}

	// GET /format?bankCode=014&account=1234567890&format=masked
	if (path === "/format") {
		const bankCode = url.searchParams.get("bankCode");
		const account = url.searchParams.get("account");
		const fmt = (url.searchParams.get("format") as AccountFormat) || "standard";
		if (!bankCode || !account) {
			return json({ error: "Parameter 'bankCode' dan 'account' wajib diisi" }, 400);
		}
		try {
			const formatted = formatAccount(bankCode, account, fmt);
			return json({ formatted });
		} catch (err) {
			return json({ error: err instanceof Error ? err.message : String(err) }, 400);
		}
	}

	// GET /generate?bankCode=014
	if (path === "/generate") {
		try {
			const result = generateAccount({
				bankCode: url.searchParams.get("bankCode") ?? undefined,
				type: (url.searchParams.get("type") as BankType) ?? undefined,
			});
			return json(result);
		} catch (err) {
			return json({ error: err instanceof Error ? err.message : String(err) }, 400);
		}
	}

	return json({ error: "Not found" }, 404);
});
