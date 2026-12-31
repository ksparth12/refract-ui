import { SITE } from "~/site";

interface Node {
	tag: string;
	attributes: Record<string, string>;
	children: (Node | string)[];
}

const VOID = new Set(["area", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
/** Things to press or to look at, which say nothing as text. */
const SILENT = new Set(["button", "canvas", "dialog", "footer", "input", "nav", "script", "select", "style", "svg", "textarea"]);
const BLOCKS = new Set(["article", "aside", "dd", "div", "dl", "dt", "figure", "h1", "h2", "h3", "h4", "h5", "h6", "header", "li", "main", "ol", "p", "pre", "section", "ul"]);

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (text: string) =>
	text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (all, name: string) =>
		name[0] === "#" ? String.fromCodePoint(name[1]!.toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10)) : (ENTITIES[name] ?? all),
	);

/** Reads what React writes, where every tag is closed and every `<` in a text is escaped. */
function parse(html: string) {
	const root: Node = { tag: "", attributes: {}, children: [] };
	const open = [root];
	for (const [, close, tag, rest, text] of html.replace(/<!--[\s\S]*?-->/g, "").matchAll(/<(\/?)([a-zA-Z][\w-]*)((?:[^>"]|"[^"]*")*)>|([^<]+)/g)) {
		const parent = open.at(-1)!;
		if (text) parent.children.push(decode(text));
		else if (close) open.pop();
		else {
			const attributes = Object.fromEntries([...rest!.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, name, value = ""]) => [name!, decode(value)]));
			const node: Node = { tag: tag!.toLowerCase(), attributes, children: [] };
			parent.children.push(node);
			if (!VOID.has(node.tag) && !rest!.endsWith("/")) open.push(node);
		}
	}
	return root;
}

/** Live examples and controls (`data-control`) are left out. Their code, where a page shows it, is not. */
const silent = ({ tag, attributes }: Node) =>
	SILENT.has(tag) || "hidden" in attributes || "data-control" in attributes || attributes["aria-hidden"] === "true" || (attributes.class ?? "").split(" ").includes("vitre-provider");

const raw = (node: Node | string): string => (typeof node === "string" ? node : node.children.map(raw).join(""));

function inline(node: Node | string): string {
	if (typeof node === "string") return node.replace(/\s+/g, " ");
	if (silent(node)) return "";
	const inside = node.children.map(inline).join("");
	if (node.tag === "br") return "\n";
	if (node.tag === "code") return `\`${raw(node)}\``;
	if (node.tag === "strong" || node.tag === "b") return `**${inside}**`;
	if (node.tag === "img") return node.attributes.alt ? `![${node.attributes.alt}](${new URL(node.attributes.src!, SITE)})` : "";
	const { href } = node.attributes;
	if (node.tag === "a" && href && !href.startsWith("#") && inside.trim()) return `[${inside.trim()}](${new URL(href, SITE)})`;
	return inside;
}

const language = (name = "") => /\.(\w+)$/.exec(name)?.[1] ?? "sh";
const hasBlocks = (node: Node): boolean => node.children.some((child) => typeof child !== "string" && (BLOCKS.has(child.tag) || hasBlocks(child)));

/** The blocks of a node, each a paragraph, a heading, a list or some code. */
function blocks(node: Node): string[] {
	const out: string[] = [];
	let line = "";
	const flush = () => {
		// Links that only a gap keeps apart on the page.
		if (line.trim()) out.push(line.trim().replaceAll(")[", ") ["));
		line = "";
	};
	for (const child of node.children) {
		if (typeof child === "string") line += inline(child);
		else if (silent(child)) continue;
		else if (!BLOCKS.has(child.tag) && !hasBlocks(child)) line += inline(child);
		else {
			flush();
			out.push(...block(child));
		}
	}
	flush();
	return out;
}

function block(node: Node): string[] {
	const { tag, attributes } = node;
	// A command that is a control on the page, in one piece.
	if (attributes["data-command"]) return [`\`\`\`sh\n${attributes["data-command"]}\n\`\`\``];
	if (tag === "pre") return [`\`\`\`${language(attributes["aria-label"])}\n${raw(node).trimEnd()}\n\`\`\``];
	if (/^h\d$/.test(tag)) {
		const title = inline(node).trim();
		return title ? [`${"#".repeat(Number(tag[1]))} ${title}`] : [];
	}
	if (tag === "ul" || tag === "ol") {
		const items = node.children.filter((child) => typeof child !== "string").map((item) => blocks(item).map((part) => part.replace(/^#+ (.*)$/, "**$1**")).join(" "));
		return [items.filter(Boolean).map((item, i) => `${tag === "ol" ? `${i + 1}.` : "-"} ${item}`).join("\n")].filter(Boolean);
	}
	if (tag === "dl") {
		const items: string[] = [];
		const walk = (part: Node) => {
			for (const child of part.children) {
				if (typeof child === "string") continue;
				if (child.tag === "dt") items.push(`- **${inline(child).trim()}**`);
				else if (child.tag === "dd") items[items.length - 1] += `: ${blocks(child).join(" ")}`;
				else walk(child);
			}
		};
		walk(node);
		return [items.join("\n")];
	}
	return blocks(node);
}

/** What a page says, from the HTML it is made of, so that the two can never differ. */
export function fromHtml(html: string) {
	const main = html.slice(html.indexOf("<main"), html.lastIndexOf("</main>") + "</main>".length);
	return `${blocks(parse(main)).join("\n\n")}\n`;
}
