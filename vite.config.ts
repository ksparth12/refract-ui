import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { cloudflare } from "@cloudflare/vite-plugin";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { shaders } from "./packages/refract-ui/compress.mjs";
import { code } from "./plugins/code.ts";

/** The library's source, on the computer that has it. Elsewhere its ready-built files are used. */
const source = fileURLToPath(new URL("packages/refract-ui/src/", import.meta.url));

export default defineConfig({
	plugins: [
		code(),
		shaders(),
		cloudflare({ viteEnvironment: { name: "ssr" } }),
		tailwindcss(),
		reactRouter(),
	],
	environments: {
		ssr: { build: { sourcemap: true } },
	},
	server: { port: 5000, strictPort: true },
	resolve: { tsconfigPaths: true, alias: existsSync(source) ? { "refract-ui/styles.css": `${source}styles.css` } : {} },
});
