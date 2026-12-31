// What people get is made small and holds only what they need. The source stays as it is.
import { existsSync, globSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, normalize } from "node:path";

/** Takes comments and indents out, but leaves the owner's notice in. */
export const squeeze = (text) =>
	text
		.replace(/\/\*[\s\S]*?\*\//g, (comment) => (comment.includes("Copyright (c)") ? comment : ""))
		.replace(/[ \t]+$/gm, "")
		.replace(/^[ \t]+/gm, "")
		.replace(/\n{2,}/g, "\n");

/** The programs for the graphics card and the colors' style sheet are texts, which build tools leave alone. */
export const shaders = () => ({
	name: "refract-ui-shaders",
	apply: "build",
	enforce: "pre",
	transform: (code, id) => (/refract-ui\/src\/(engine\/shaders\.ts|core\/tones\.tsx)$/.test(id) ? { code: squeeze(code), map: null } : undefined),
});

/** Keeps only the types that can be reached from what the library exports. */
export function trimTypes(dist) {
	const files = new Map();
	const load = (file) => {
		if (files.has(file)) return files.get(file);
		const parts = [];
		let depth = 0;
		// A statement begins where a line without an indent does, outside of braces and comments.
		let comment = "";
		for (const line of readFileSync(file, "utf8").split("\n")) {
			if (!parts.length || (depth === 0 && /^(export|import|declare|interface|type|\/\*\*|\/\/)/.test(line) && !comment)) parts.push("");
			if (depth === 0 && /^\/\*\*/.test(line)) comment = "open";
			parts[parts.length - 1] += `${line}\n`;
			if (comment) {
				if (line.includes("*/")) comment = "";
				// What follows belongs to its comment.
				if (!comment) depth = -1;
				continue;
			}
			if (depth === -1) depth = 0;
			for (const sign of line.replace(/\/\*.*?\*\//g, "").replace(/=>/g, "")) depth += "{([".includes(sign) ? 1 : "})]".includes(sign) ? -1 : 0;
		}
		const all = parts.map((text) => {
			const bare = text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\/\/.*$/gm, "").trim();
			const from = bare.match(/from\s+"([^"]+)"/)?.[1];
			const list = from && bare.match(/\{([^}]*)\}/)?.[1].split(",").map((name) => name.trim()).filter(Boolean);
			const name = bare.match(/^(?:export )?(?:declare )?(?:abstract )?(?:interface|type|class|function|const|let|enum) (\w+)/)?.[1];
			return { text, bare, from, list, name, path: from?.startsWith(".") ? normalize(join(dirname(file), from.replace(/\.js$/, ".d.ts"))) : undefined, used: new Set(), keep: false };
		});
		files.set(file, all);
		return all;
	};
	const short = (item) => item.replace(/^type /, "").split(" as ");
	const need = (file, name) => {
		for (const part of load(file)) {
			if (part.name === name && !part.keep) {
				part.keep = true;
				for (const word of new Set(part.bare.match(/[A-Za-z_$][\w$]*/g))) if (word !== name) need(file, word);
			}
			const item = part.list?.find((entry) => (short(entry)[1] ?? short(entry)[0]) === name);
			if (item && !part.used.has(item)) {
				part.used.add(item);
				if (part.path) need(part.path, short(item)[0]);
			}
		}
	};
	const index = join(dist, "index.d.ts");
	for (const part of load(index)) for (const item of part.list ?? []) need(index, short(item)[1] ?? short(item)[0]);
	let gone = 0;
	for (const name of globSync("**/*.d.ts", { cwd: dist })) {
		const file = join(dist, name);
		const parts = files.get(file);
		const text = parts?.map((part) => (part.keep ? part.text : part.used.size ? part.bare.replace(/\{[^}]*\}/, `{ ${[...part.used].join(", ")} }`) + "\n" : "")).join("");
		if (text) writeFileSync(file, text);
		else {
			rmSync(file);
			gone++;
		}
	}
	for (const folder of ["engine", "core"]) if (existsSync(join(dist, folder)) && !globSync("**/*.d.ts", { cwd: join(dist, folder) }).length) rmSync(join(dist, folder), { recursive: true });
	return gone;
}
