import { defineConfig } from "tsup";

export default defineConfig({
	entry: [
		"src/index.ts",
		"src/types.ts",
		"src/banks.ts",
		"src/validate.ts",
		"src/format.ts",
		"src/generate.ts",
	],
	format: ["esm", "cjs"],
	dts: true,
	splitting: false,
	clean: true,
});
