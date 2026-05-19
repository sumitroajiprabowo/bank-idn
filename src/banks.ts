/**
 * Indonesian bank database.
 *
 * Maps BI 3-digit bank codes to bank information.
 * Data compiled from Bank Indonesia's official registry
 * and Wikipedia's list of Indonesian banks as of May 2025.
 *
 * Categories:
 * - **BUMN** — 4 state-owned banks
 * - **Swasta** — private national banks
 * - **Syariah** — Islamic banks
 * - **Digital** — digital-only banks
 * - **BPD** — regional development banks
 * - **Asing** — foreign bank branches
 *
 * @module banks
 */

import type { Bank, BankType } from "./types";

/**
 * Complete map of active Indonesian bank codes to their information.
 *
 * Key: 3-digit BI bank code (e.g. `"014"`)
 * Value: {@link Bank} with name, shortName, swift, type, accountLengths
 *
 * @since 1.0.0
 */
export const BANK_MAP: ReadonlyMap<string, Bank> = new Map<string, Bank>([
	// ── BUMN (4 banks) ──────────────────────────────────────────────────
	[
		"002",
		{
			code: "002",
			name: "Bank Rakyat Indonesia",
			shortName: "BRI",
			swift: "BRINIDJA",
			type: "bumn",
			accountLengths: [15],
		},
	],
	[
		"008",
		{
			code: "008",
			name: "Bank Mandiri",
			shortName: "Mandiri",
			swift: "BMRIIDJA",
			type: "bumn",
			accountLengths: [13],
		},
	],
	[
		"009",
		{
			code: "009",
			name: "Bank Negara Indonesia",
			shortName: "BNI",
			swift: "BNINIDJA",
			type: "bumn",
			accountLengths: [10],
		},
	],
	[
		"200",
		{
			code: "200",
			name: "Bank Tabungan Negara",
			shortName: "BTN",
			swift: "BTANIDJA",
			type: "bumn",
			accountLengths: [16],
		},
	],

	// ── Swasta Nasional (24 banks) ──────────────────────────────────────
	[
		"011",
		{
			code: "011",
			name: "Bank Danamon Indonesia",
			shortName: "Danamon",
			swift: "BDINIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"013",
		{
			code: "013",
			name: "Bank Permata",
			shortName: "Permata",
			swift: "BBBAIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"014",
		{
			code: "014",
			name: "Bank Central Asia",
			shortName: "BCA",
			swift: "CENAIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"016",
		{
			code: "016",
			name: "Bank Maybank Indonesia",
			shortName: "Maybank",
			swift: "IABORUMX",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"019",
		{
			code: "019",
			name: "Bank Panin",
			shortName: "Panin",
			swift: "PINBIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"022",
		{
			code: "022",
			name: "Bank CIMB Niaga",
			shortName: "CIMB Niaga",
			swift: "BNIAIDJA",
			type: "swasta",
			accountLengths: [13],
		},
	],
	[
		"023",
		{
			code: "023",
			name: "Bank UOB Indonesia",
			shortName: "UOB",
			swift: "BBIJIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"028",
		{
			code: "028",
			name: "Bank OCBC Indonesia",
			shortName: "OCBC",
			swift: "NABORUMY",
			type: "swasta",
			accountLengths: [12],
		},
	],
	[
		"036",
		{
			code: "036",
			name: "Bank CCB Indonesia",
			shortName: "CCB Indonesia",
			swift: "MCLORIDJ",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"037",
		{
			code: "037",
			name: "Bank Artha Graha Internasional",
			shortName: "Artha Graha",
			swift: "ARTGIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"054",
		{
			code: "054",
			name: "Bank Capital Indonesia",
			shortName: "Bank Capital",
			swift: "BCIAIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"076",
		{
			code: "076",
			name: "Bank Bumi Arta",
			shortName: "Bumi Arta",
			swift: "BBATIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"095",
		{
			code: "095",
			name: "Bank J Trust Indonesia",
			shortName: "J Trust",
			swift: "SABORUMX",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"097",
		{
			code: "097",
			name: "Bank Mayapada Internasional",
			shortName: "Mayapada",
			swift: "MAYAIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"146",
		{
			code: "146",
			name: "Bank of India Indonesia",
			shortName: "Bank of India",
			swift: "BKIDIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"151",
		{
			code: "151",
			name: "Bank Mestika Dharma",
			shortName: "Mestika",
			swift: "MEDHIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"152",
		{
			code: "152",
			name: "Bank Shinhan Indonesia",
			shortName: "Shinhan",
			swift: "SHBKIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"153",
		{
			code: "153",
			name: "Bank Sinarmas",
			shortName: "Sinarmas",
			swift: "SIMSIDJ1",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"157",
		{
			code: "157",
			name: "Bank Maspion",
			shortName: "Maspion",
			swift: "MASOIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"161",
		{
			code: "161",
			name: "Bank Ganesha",
			shortName: "Ganesha",
			swift: "GANEIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"164",
		{
			code: "164",
			name: "Bank ICBC Indonesia",
			shortName: "ICBC",
			swift: "ICBKIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"167",
		{
			code: "167",
			name: "Bank QNB Indonesia",
			shortName: "QNB",
			swift: "AWANIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"212",
		{
			code: "212",
			name: "Bank Woori Saudara",
			shortName: "Woori Saudara",
			swift: "BSDRIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"426",
		{
			code: "426",
			name: "Bank Mega",
			shortName: "Mega",
			swift: "MEGAIDJA",
			type: "swasta",
			accountLengths: [15],
		},
	],

	// ── Syariah (9 banks) ───────────────────────────────────────────────
	[
		"147",
		{
			code: "147",
			name: "Bank Muamalat Indonesia",
			shortName: "Muamalat",
			swift: "MUABIDJA",
			type: "syariah",
			accountLengths: [10],
		},
	],
	[
		"405",
		{
			code: "405",
			name: "Bank Syariah Nasional",
			shortName: "BSN",
			swift: null,
			type: "syariah",
			accountLengths: [10],
		},
	],
	[
		"425",
		{
			code: "425",
			name: "Bank BJB Syariah",
			shortName: "BJB Syariah",
			swift: null,
			type: "syariah",
			accountLengths: [10],
		},
	],
	[
		"451",
		{
			code: "451",
			name: "Bank Syariah Indonesia",
			shortName: "BSI",
			swift: "BSMDIDJA",
			type: "syariah",
			accountLengths: [10],
		},
	],
	[
		"506",
		{
			code: "506",
			name: "Bank Mega Syariah",
			shortName: "Mega Syariah",
			swift: "BULORIDJ",
			type: "syariah",
			accountLengths: [10],
		},
	],
	[
		"517",
		{
			code: "517",
			name: "Bank Panin Dubai Syariah",
			shortName: "Panin Syariah",
			swift: null,
			type: "syariah",
			accountLengths: [10],
		},
	],
	[
		"521",
		{
			code: "521",
			name: "Bank KB Syariah",
			shortName: "KB Syariah",
			swift: null,
			type: "syariah",
			accountLengths: [10],
		},
	],
	[
		"536",
		{
			code: "536",
			name: "Bank BCA Syariah",
			shortName: "BCA Syariah",
			swift: "BCASIDJA",
			type: "syariah",
			accountLengths: [10],
		},
	],
	[
		"547",
		{
			code: "547",
			name: "Bank BTPN Syariah",
			shortName: "BTPN Syariah",
			swift: null,
			type: "syariah",
			accountLengths: [10],
		},
	],

	// ── Digital (14 banks) ──────────────────────────────────────────────
	[
		"213",
		{
			code: "213",
			name: "Bank SMBC Indonesia",
			shortName: "SMBC",
			swift: "SABORUMS",
			type: "digital",
			accountLengths: [10],
		},
	],
	[
		"253",
		{
			code: "253",
			name: "Bank Nano Syariah",
			shortName: "Nano Syariah",
			swift: null,
			type: "digital",
			accountLengths: [10],
		},
	],
	[
		"459",
		{
			code: "459",
			name: "Bank Krom Indonesia",
			shortName: "Krom",
			swift: null,
			type: "digital",
			accountLengths: [10],
		},
	],
	[
		"472",
		{
			code: "472",
			name: "Bank Saqu Indonesia",
			shortName: "Saqu",
			swift: null,
			type: "digital",
			accountLengths: [10],
		},
	],
	[
		"484",
		{
			code: "484",
			name: "Bank Hana Indonesia",
			shortName: "Hana",
			swift: "HNBNIDJA",
			type: "digital",
			accountLengths: [10],
		},
	],
	[
		"485",
		{
			code: "485",
			name: "Bank MNC Internasional",
			shortName: "MNC",
			swift: "BDKIIDJA",
			type: "digital",
			accountLengths: [10],
		},
	],
	[
		"490",
		{
			code: "490",
			name: "Bank Neo Commerce",
			shortName: "Neo",
			swift: null,
			type: "digital",
			accountLengths: [10],
		},
	],
	[
		"494",
		{
			code: "494",
			name: "Bank Raya Indonesia",
			shortName: "Raya",
			swift: null,
			type: "digital",
			accountLengths: [10],
		},
	],
	[
		"501",
		{
			code: "501",
			name: "Bank Digital BCA",
			shortName: "Blu BCA",
			swift: null,
			type: "digital",
			accountLengths: [10],
		},
	],
	[
		"531",
		{
			code: "531",
			name: "Bank Amar Indonesia",
			shortName: "Amar",
			swift: null,
			type: "digital",
			accountLengths: [10],
		},
	],
	[
		"535",
		{
			code: "535",
			name: "Bank Seabank Indonesia",
			shortName: "SeaBank",
			swift: null,
			type: "digital",
			accountLengths: [10],
		},
	],
	[
		"542",
		{
			code: "542",
			name: "Bank Jago",
			shortName: "Jago",
			swift: null,
			type: "digital",
			accountLengths: [10],
		},
	],
	[
		"562",
		{
			code: "562",
			name: "Bank Superbank Indonesia",
			shortName: "Superbank",
			swift: null,
			type: "digital",
			accountLengths: [10],
		},
	],
	[
		"567",
		{
			code: "567",
			name: "Bank Allo Indonesia",
			shortName: "Allo Bank",
			swift: null,
			type: "digital",
			accountLengths: [10],
		},
	],

	// ── Swasta Lain (11 banks) ──────────────────────────────────────────
	[
		"111",
		{
			code: "111",
			name: "Bank Jakarta",
			shortName: "Bank Jakarta",
			swift: null,
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"441",
		{
			code: "441",
			name: "Bank KB Indonesia",
			shortName: "KB Indonesia",
			swift: "BDKIIDJ1",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"498",
		{
			code: "498",
			name: "Bank SBI Indonesia",
			shortName: "SBI Indonesia",
			swift: null,
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"503",
		{
			code: "503",
			name: "Bank Nationalnobu",
			shortName: "Nobu",
			swift: "NOBUIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"513",
		{
			code: "513",
			name: "Bank Ina Perdana",
			shortName: "Ina Perdana",
			swift: null,
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"523",
		{
			code: "523",
			name: "Bank Sahabat Sampoerna",
			shortName: "Sampoerna",
			swift: null,
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"526",
		{
			code: "526",
			name: "Bank Oke Indonesia",
			shortName: "Oke",
			swift: null,
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"548",
		{
			code: "548",
			name: "Bank Multiarta Sentosa",
			shortName: "Multiarta",
			swift: null,
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"553",
		{
			code: "553",
			name: "Bank Hibank Indonesia",
			shortName: "Hibank",
			swift: null,
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"555",
		{
			code: "555",
			name: "Bank Index Selindo",
			shortName: "Index Selindo",
			swift: null,
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"564",
		{
			code: "564",
			name: "Bank Mandiri Taspen",
			shortName: "Mandiri Taspen",
			swift: null,
			type: "swasta",
			accountLengths: [13],
		},
	],
	[
		"566",
		{
			code: "566",
			name: "Bank Victoria Internasional",
			shortName: "Victoria",
			swift: "BVICIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"945",
		{
			code: "945",
			name: "Bank IBK Indonesia",
			shortName: "IBK",
			swift: null,
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"947",
		{
			code: "947",
			name: "Bank Aladin Syariah",
			shortName: "Aladin",
			swift: null,
			type: "swasta",
			accountLengths: [10],
		},
	],
	[
		"949",
		{
			code: "949",
			name: "Bank CTBC Indonesia",
			shortName: "CTBC",
			swift: "CTCBIDJA",
			type: "swasta",
			accountLengths: [10],
		},
	],

	// ── BPD / Bank Pembangunan Daerah (26 banks) ────────────────────────
	[
		"110",
		{
			code: "110",
			name: "Bank Pembangunan Daerah Jawa Barat dan Banten",
			shortName: "BJB",
			swift: "PABORUMX",
			type: "bpd",
			accountLengths: [13],
		},
	],
	[
		"112",
		{
			code: "112",
			name: "Bank BPD DIY",
			shortName: "BPD DIY",
			swift: "PDYKIDJ1",
			type: "bpd",
			accountLengths: [13],
		},
	],
	[
		"113",
		{
			code: "113",
			name: "Bank Jateng",
			shortName: "Jateng",
			swift: "PDJGIDJA",
			type: "bpd",
			accountLengths: [13],
		},
	],
	[
		"114",
		{
			code: "114",
			name: "Bank Jatim",
			shortName: "Jatim",
			swift: "PDJTIDJ1",
			type: "bpd",
			accountLengths: [14],
		},
	],
	[
		"115",
		{
			code: "115",
			name: "Bank Jambi",
			shortName: "Jambi",
			swift: "PDJMIDJA",
			type: "bpd",
			accountLengths: [11],
		},
	],
	[
		"116",
		{
			code: "116",
			name: "Bank Aceh Syariah",
			shortName: "Aceh",
			swift: "PDACIDJA",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"117",
		{
			code: "117",
			name: "Bank Sumut",
			shortName: "Sumut",
			swift: "PDSUIDS1",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"118",
		{
			code: "118",
			name: "Bank Nagari",
			shortName: "Nagari",
			swift: "PDSBIDJP",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"119",
		{
			code: "119",
			name: "Bank BRK Syariah",
			shortName: "BRK Syariah",
			swift: "PDRIIDJA",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"120",
		{
			code: "120",
			name: "Bank Sumsel Babel",
			shortName: "Sumsel Babel",
			swift: "PDSSIDJ1",
			type: "bpd",
			accountLengths: [11],
		},
	],
	[
		"121",
		{
			code: "121",
			name: "Bank Lampung",
			shortName: "Lampung",
			swift: "PDLPIDJA",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"122",
		{
			code: "122",
			name: "Bank Kalsel",
			shortName: "Kalsel",
			swift: "PDKSIDJA",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"123",
		{
			code: "123",
			name: "Bank Kalbar",
			shortName: "Kalbar",
			swift: "PDKBIDJA",
			type: "bpd",
			accountLengths: [11],
		},
	],
	[
		"124",
		{
			code: "124",
			name: "Bank Kaltimtara",
			shortName: "Kaltimtara",
			swift: "PDKTIDJ1",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"125",
		{
			code: "125",
			name: "Bank Kalteng",
			shortName: "Kalteng",
			swift: "PDKCIDJA",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"126",
		{
			code: "126",
			name: "Bank Sulselbar",
			shortName: "Sulselbar",
			swift: "PDSLIDJA",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"127",
		{
			code: "127",
			name: "Bank BSG",
			shortName: "BSG",
			swift: "PDSGIDJA",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"128",
		{
			code: "128",
			name: "Bank NTB Syariah",
			shortName: "NTB Syariah",
			swift: "PDNBIDJA",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"129",
		{
			code: "129",
			name: "Bank BPD Bali",
			shortName: "BPD Bali",
			swift: "PDBORIDJ",
			type: "bpd",
			accountLengths: [13],
		},
	],
	[
		"130",
		{
			code: "130",
			name: "Bank NTT",
			shortName: "NTT",
			swift: "PDNTIDJA",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"131",
		{
			code: "131",
			name: "Bank Maluku Malut",
			shortName: "Maluku Malut",
			swift: "PDMLIDJ1",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"132",
		{
			code: "132",
			name: "Bank Papua",
			shortName: "Papua",
			swift: "PDIJIDJA",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"133",
		{
			code: "133",
			name: "Bank Bengkulu",
			shortName: "Bengkulu",
			swift: "PDBKIDJA",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"134",
		{
			code: "134",
			name: "Bank Sulteng",
			shortName: "Sulteng",
			swift: "PDSTIDJA",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"135",
		{
			code: "135",
			name: "Bank Sultra",
			shortName: "Sultra",
			swift: "PDSRIDJA",
			type: "bpd",
			accountLengths: [10],
		},
	],
	[
		"137",
		{
			code: "137",
			name: "Bank Banten",
			shortName: "Banten",
			swift: null,
			type: "bpd",
			accountLengths: [10],
		},
	],

	// ── Bank Asing / Foreign Banks (10 banks) ───────────────────────────
	[
		"031",
		{
			code: "031",
			name: "Citibank",
			shortName: "Citibank",
			swift: "CITIIDJX",
			type: "asing",
			accountLengths: [10],
		},
	],
	[
		"032",
		{
			code: "032",
			name: "JPMorgan Chase Bank",
			shortName: "JPMorgan",
			swift: "CHASIDJX",
			type: "asing",
			accountLengths: [10],
		},
	],
	[
		"033",
		{
			code: "033",
			name: "Bank of America",
			shortName: "Bank of America",
			swift: "BOFAID2X",
			type: "asing",
			accountLengths: [10],
		},
	],
	[
		"042",
		{
			code: "042",
			name: "MUFG Bank",
			shortName: "MUFG",
			swift: "BOTKIDJX",
			type: "asing",
			accountLengths: [10],
		},
	],
	[
		"046",
		{
			code: "046",
			name: "Bank DBS Indonesia",
			shortName: "DBS",
			swift: "DBSBIDJA",
			type: "asing",
			accountLengths: [10],
		},
	],
	[
		"047",
		{
			code: "047",
			name: "Bank Resona Perdania",
			shortName: "Resona",
			swift: "BPIAIDJA",
			type: "asing",
			accountLengths: [10],
		},
	],
	[
		"048",
		{
			code: "048",
			name: "Bank Mizuho Indonesia",
			shortName: "Mizuho",
			swift: "MHCCIDJA",
			type: "asing",
			accountLengths: [10],
		},
	],
	[
		"050",
		{
			code: "050",
			name: "Standard Chartered Bank",
			shortName: "StanChart",
			swift: "SCBLIDJX",
			type: "asing",
			accountLengths: [10],
		},
	],
	[
		"057",
		{
			code: "057",
			name: "Bank BNP Paribas Indonesia",
			shortName: "BNP Paribas",
			swift: "BNPAIDJA",
			type: "asing",
			accountLengths: [10],
		},
	],
	[
		"061",
		{
			code: "061",
			name: "Bank ANZ Indonesia",
			shortName: "ANZ",
			swift: "ANZBIDJX",
			type: "asing",
			accountLengths: [10],
		},
	],
	[
		"067",
		{
			code: "067",
			name: "Deutsche Bank",
			shortName: "Deutsche Bank",
			swift: "DEUTIDJX",
			type: "asing",
			accountLengths: [10],
		},
	],
	[
		"069",
		{
			code: "069",
			name: "Bank of China",
			shortName: "Bank of China",
			swift: "BKCHIDJA",
			type: "asing",
			accountLengths: [10],
		},
	],
	[
		"087",
		{
			code: "087",
			name: "Bank HSBC Indonesia",
			shortName: "HSBC",
			swift: "HABORUMX",
			type: "asing",
			accountLengths: [10],
		},
	],
]);

/**
 * Look up bank information by 3-digit BI code.
 *
 * @param code - 3-digit BI bank code (e.g. `"014"`)
 * @returns Bank info or `undefined` if code is not recognized
 *
 * @example
 * ```typescript
 * getBank("014"); // { code: "014", name: "Bank Central Asia", ... }
 * getBank("999"); // undefined
 * ```
 *
 * @since 1.0.0
 */
export function getBank(code: string): Bank | undefined {
	return BANK_MAP.get(code);
}

/**
 * Get all registered banks and their information.
 *
 * @returns Array of `[code, bank]` tuples
 *
 * @example
 * ```typescript
 * const all = getBanks();
 * // [["002", { code: "002", name: "Bank Rakyat Indonesia", ... }], ...]
 * ```
 *
 * @since 1.0.0
 */
export function getBanks(): ReadonlyArray<readonly [string, Bank]> {
	return [...BANK_MAP.entries()];
}

/**
 * Get all banks of a specific type.
 *
 * @param type - Bank type to filter by
 * @returns Array of matching banks
 *
 * @example
 * ```typescript
 * getBanksByType("bumn");
 * // [{ code: "002", name: "Bank Rakyat Indonesia", ... }, ...]
 *
 * getBanksByType("digital");
 * // [{ code: "542", name: "Bank Jago", ... }, ...]
 * ```
 *
 * @since 1.0.0
 */
export function getBanksByType(type: BankType): Bank[] {
	const banks: Bank[] = [];
	for (const [, bank] of BANK_MAP) {
		if (bank.type === type) {
			banks.push(bank);
		}
	}
	return banks;
}

/**
 * Search banks by name, short name, or code.
 *
 * Case-insensitive partial match.
 *
 * @param query - Search query
 * @returns Array of matching banks
 *
 * @example
 * ```typescript
 * searchBank("BCA");
 * // [{ code: "014", name: "Bank Central Asia", shortName: "BCA", ... },
 * //  { code: "501", name: "Bank Digital BCA", shortName: "Blu BCA", ... },
 * //  { code: "536", name: "Bank BCA Syariah", shortName: "BCA Syariah", ... }]
 *
 * searchBank("014");
 * // [{ code: "014", name: "Bank Central Asia", ... }]
 * ```
 *
 * @since 1.0.0
 */
export function searchBank(query: string): Bank[] {
	const lower = query.toLowerCase();
	const results: Bank[] = [];
	for (const [, bank] of BANK_MAP) {
		if (
			bank.code.includes(lower) ||
			bank.name.toLowerCase().includes(lower) ||
			bank.shortName.toLowerCase().includes(lower)
		) {
			results.push(bank);
		}
	}
	return results;
}
