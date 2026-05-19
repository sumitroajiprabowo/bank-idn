# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-05-19

### Added

- Database 105 bank aktif Indonesia (BUMN, swasta, syariah, digital, BPD, asing)
- `getBank()` — lookup informasi bank berdasarkan kode BI
- `getBanks()` — daftar semua bank sebagai array of tuples
- `getBanksByType()` — filter bank berdasarkan kategori
- `searchBank()` — cari bank berdasarkan kode, nama, atau singkatan
- `validateAccount()` — validasi nomor rekening dengan discriminated union
- `formatAccount()` — format nomor rekening (standard, masked, spaced, compact)
- `generateAccount()` — generate nomor rekening valid untuk testing
- `BANK_MAP` — ReadonlyMap lengkap kode bank ke informasi bank
- Dual ESM + CJS build
- Sub-path exports untuk tree-shaking
- TypeScript strict mode dengan declaration files
- 100% test coverage (statements, branches, functions, lines)
