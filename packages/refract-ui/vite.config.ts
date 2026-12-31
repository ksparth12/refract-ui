import { readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "vitest/config";
import { shaders, squeeze } from "./compress.mjs";

/** Stays in minified builds, because of the "!". */
const NOTICE = "/*! Refract UI | Copyright (c) 2026 Parth Sharma | MIT with Commons Clause and Credit Condition | https://refractui.com/docs/license */";

export default defineConfig({
	build: {
		lib: { entry: "src/index.ts", formats: ["es"], fileName: "index" },
		target: "es2022",
		minify: true,
		rolldownOptions: {
			external: [/^react($|\/)/, /^react-dom($|\/)/],
			// Components use state and effects, so server component bundlers have to know.
			output: { banner: `"use client";`, minify: true },
		},
	},
	plugins: [
		shaders(),
		{
			name: "styles",
			apply: "build",
			closeBundle: () => {
				// Making it small takes every comment out, so the notice comes after that.
				writeFileSync("dist/index.js", readFileSync("dist/index.js", "utf8").replace(/^"use client";\n?/, `"use client";\n${NOTICE}\n`));
				writeFileSync("dist/styles.css", `${NOTICE}\n${squeeze(readFileSync("src/styles.css", "utf8")).replace(/\/\*[\s\S]*?\*\/\n?/g, "").trim()}\n`);
			},
		},
	],
	test: { environment: "jsdom", include: ["test/**/*.test.{ts,tsx}"], setupFiles: ["test/setup.ts"] },
});
