// Runs a script of the library where its source is. Without the source, the ready-built library in dist is used as it is.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const [task] = process.argv.slice(2);
if (!existsSync(new URL("../packages/refract-ui/src/index.ts", import.meta.url))) {
	console.log(`The library is ready built, nothing to ${task}.`);
} else {
	process.exitCode = spawnSync("npm", ["run", task, "-w", "refract-ui"], { stdio: "inherit", shell: process.platform === "win32" }).status ?? 1;
}
