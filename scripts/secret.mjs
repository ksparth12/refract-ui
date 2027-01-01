/*
 * Gives the Worker online the GitHub token that .env holds: `npm run secret`. Once is enough, a deploy keeps it. Do it again
 * after the token was replaced. The token goes to Wrangler through a pipe, so it is never shown.
 */
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseEnv } from "node:util";

const saved = parseEnv(readFileSync(new URL("../.env", import.meta.url), "utf8"));
const token = saved.GITHUB_TOKEN;
if (!token) {
	console.error("There is no GITHUB_TOKEN in .env.");
	process.exit(1);
}
const env = { ...process.env, WRANGLER_SEND_METRICS: "false" };
for (const [key, value] of Object.entries(saved)) if (value && key !== "GITHUB_TOKEN") env[key] = value;
// An empty one counts as a token that is wrong.
if (!env.CLOUDFLARE_API_TOKEN) delete env.CLOUDFLARE_API_TOKEN;

const { status } = spawnSync("npx", ["--yes", "wrangler@4.177.0", "secret", "put", "GITHUB_TOKEN", "--name", "refract-ui"], { cwd: fileURLToPath(new URL("../", import.meta.url)), env, input: token, stdio: ["pipe", "inherit", "inherit"] });
process.exit(status ?? 1);
