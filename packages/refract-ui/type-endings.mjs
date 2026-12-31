// Adds `.js` to the relative imports in the type files, which Node's own way of finding modules needs.
import { existsSync, globSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { trimTypes } from "./compress.mjs";

const dist = fileURLToPath(new URL("dist/", import.meta.url));
let count = 0;
for (const name of globSync("**/*.d.ts", { cwd: dist })) {
	const file = join(dist, name);
	const text = readFileSync(file, "utf8");
	const next = text.replace(/((?:from|import)\s*\(?\s*")(\.{1,2}\/[^"]+?)(")/g, (all, before, path, after) => {
		if (/\.(js|css|json)$/.test(path)) return all;
		const base = join(dirname(file), path);
		if (existsSync(`${base}.d.ts`)) return `${before}${path}.js${after}`;
		if (existsSync(join(base, "index.d.ts"))) return `${before}${path}/index.js${after}`;
		throw new Error(`${name} imports ${path}, which has no types.`);
	});
	if (next === text) continue;
	writeFileSync(file, next);
	count++;
}
console.log(`Endings added in ${count} type files. ${trimTypes(dist)} left out that nobody needs.`);
