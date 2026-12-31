/*
 * Puts the finished build online: `npm run deploy`. It signs in with what .env holds, a token or the global key with its email.
 * `cf deploy` takes no global key, so Wrangler uploads what the build made. `--dry-run` only shows what it would do.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseEnv } from "node:util";

const root = new URL("../", import.meta.url);
const output = new URL(".cloudflare/output/v1/workers/default/", root);
const file = new URL(".env", root);
const { name, compatibilityDate, compatibilityFlags, domains, observability, manifest } = JSON.parse(readFileSync(new URL("worker.config.json", output), "utf8"));

const config = new URL("wrangler.json", output);
writeFileSync(config, JSON.stringify({
	name,
	main: `bundle/${manifest.mainModule}`,
	compatibility_date: compatibilityDate,
	compatibility_flags: compatibilityFlags,
	no_bundle: true,
	find_additional_modules: true,
	base_dir: "bundle",
	rules: [{ type: "ESModule", globs: ["**/*.js"] }],
	assets: { directory: "assets" },
	routes: domains.map((pattern) => ({ pattern, custom_domain: true })),
	workers_dev: false,
	preview_urls: false,
	observability,
}, null, "\t"));

const saved = existsSync(file) ? parseEnv(readFileSync(file, "utf8")) : {};
const env = { ...process.env, WRANGLER_SEND_METRICS: "false" };
for (const [key, value] of Object.entries(saved)) if (value) env[key] = value;
// An empty one counts as a token that is wrong.
if (!env.CLOUDFLARE_API_TOKEN) delete env.CLOUDFLARE_API_TOKEN;

const { status } = spawnSync("npx", ["--yes", "wrangler@4.177.0", "deploy", "--config", fileURLToPath(config), ...process.argv.slice(2)], { cwd: fileURLToPath(output), env, stdio: "inherit" });
process.exit(status ?? 1);
