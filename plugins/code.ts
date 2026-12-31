import { readFile } from "node:fs/promises";
import { createHighlighter, type ThemeRegistration } from "shiki";
import type { Plugin } from "vite";

export interface Code {
	/** As written, for copying. */
	text: string;
	/** Colored, for the inside of a `<code>`. Each line is a `.line`. */
	html: string;
}

const color = (scope: string[], name: string) => ({ scope, settings: { foreground: `var(--code-${name})` } });

/** The colors are in app.css, so light and dark share one piece of HTML. Later rules win a tie. */
const theme: ThemeRegistration = {
	name: "refract",
	type: "dark",
	fg: "var(--code-text)",
	bg: "transparent",
	settings: [
		{ settings: { foreground: "var(--code-text)" } },
		color(["punctuation", "meta.brace", "keyword.operator"], "quiet"),
		color(["comment", "punctuation.definition.comment"], "quiet"),
		color(["keyword", "storage", "keyword.operator.new", "keyword.operator.expression"], "keyword"),
		color(["string", "punctuation.definition.string"], "string"),
		color(["constant.numeric", "constant.language", "support.constant", "keyword.other.unit"], "number"),
		color(["entity.name.function", "support.function"], "function"),
		color(["entity.name.tag", "support.class.component", "entity.name.type", "support.type.primitive"], "tag"),
		color(["entity.other.attribute-name", "support.type.property-name"], "attribute"),
	],
};

/** `import code from "./file.tsx?code"` gives a file's text and its colored HTML, made at build time. */
export function code(): Plugin {
	const prefix = "\0code:";
	const highlighter = createHighlighter({ themes: [theme], langs: ["tsx", "css"] });
	return {
		name: "code",
		enforce: "pre",
		async resolveId(id, importer) {
			if (!id.endsWith("?code")) return;
			const file = await this.resolve(id.slice(0, -"?code".length), importer, { skipSelf: true });
			return file && `${prefix}${file.id}.js`;
		},
		async load(id) {
			if (!id.startsWith(prefix)) return;
			const file = id.slice(prefix.length, -".js".length);
			this.addWatchFile(file);
			const text = (await readFile(file, "utf8")).trimEnd();
			const page = (await highlighter).codeToHtml(text, { lang: file.endsWith(".css") ? "css" : "tsx", theme: "refract" });
			const html = page.slice(page.indexOf("<code>") + "<code>".length, page.lastIndexOf("</code>"));
			return `export default ${JSON.stringify({ text, html } satisfies Code)}`;
		},
	};
}
