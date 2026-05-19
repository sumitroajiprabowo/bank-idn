/**
 * Contoh penggunaan bank-idn di Bun.
 *
 * Bun-native HTTP server untuk lookup bank, validasi, format, dan generate nomor rekening.
 *
 * Jalankan:
 *   bun run examples/bun.ts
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
} from "../src";
import type { AccountFormat, BankType } from "../src/types";

const server = Bun.serve({
	port: 3000,
	fetch(req) {
		const url = new URL(req.url);
		const path = url.pathname;

		// GET /bank/:code
		const bankMatch = path.match(/^\/bank\/(\d{3})$/);
		if (bankMatch) {
			const bank = getBank(bankMatch[1] as string);
			if (!bank) {
				return Response.json(
					{ error: `Kode bank "${bankMatch[1]}" tidak ditemukan` },
					{ status: 404 },
				);
			}
			return Response.json(bank);
		}

		// GET /banks?type=bumn
		if (path === "/banks") {
			const type = url.searchParams.get("type");
			if (!type) {
				return Response.json({ error: "Parameter 'type' wajib diisi" }, { status: 400 });
			}
			const banks = getBanksByType(type as BankType);
			return Response.json({ count: banks.length, banks });
		}

		// GET /search?q=BCA
		if (path === "/search") {
			const q = url.searchParams.get("q");
			if (!q) {
				return Response.json({ error: "Parameter 'q' wajib diisi" }, { status: 400 });
			}
			const results = searchBank(q);
			return Response.json({ count: results.length, results });
		}

		// GET /validate?bankCode=014&account=1234567890
		if (path === "/validate") {
			const bankCode = url.searchParams.get("bankCode");
			const account = url.searchParams.get("account");
			if (!bankCode || !account) {
				return Response.json(
					{ error: "Parameter 'bankCode' dan 'account' wajib diisi" },
					{ status: 400 },
				);
			}
			return Response.json(validateAccount(bankCode, account));
		}

		// GET /format?bankCode=014&account=1234567890&format=masked
		if (path === "/format") {
			const bankCode = url.searchParams.get("bankCode");
			const account = url.searchParams.get("account");
			const fmt = (url.searchParams.get("format") as AccountFormat) || "standard";
			if (!bankCode || !account) {
				return Response.json(
					{ error: "Parameter 'bankCode' dan 'account' wajib diisi" },
					{ status: 400 },
				);
			}
			try {
				const formatted = formatAccount(bankCode, account, fmt);
				return Response.json({ formatted });
			} catch (err) {
				return Response.json(
					{ error: err instanceof Error ? err.message : String(err) },
					{ status: 400 },
				);
			}
		}

		// GET /generate?bankCode=014
		if (path === "/generate") {
			try {
				const result = generateAccount({
					bankCode: url.searchParams.get("bankCode") ?? undefined,
					type: (url.searchParams.get("type") as BankType) ?? undefined,
				});
				return Response.json(result);
			} catch (err) {
				return Response.json(
					{ error: err instanceof Error ? err.message : String(err) },
					{ status: 400 },
				);
			}
		}

		return Response.json({ error: "Not found" }, { status: 404 });
	},
});

console.log(`bank-idn Bun server running at http://localhost:${server.port}`);
