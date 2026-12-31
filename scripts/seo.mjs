// Reads the site as a search engine or an AI tool does, and says what is wrong: `npm run seo`.
// The site has to be running (`npm run dev`, or SITE=http://localhost:1234).
// It also keeps the days in app/dates.json, which the sitemap gives as the last change of each page. `-- --check` leaves them.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const SITE = process.env.SITE ?? "http://localhost:5000";
const PUBLIC = "https://refractui.com";
const DATES = new URL("../app/dates.json", import.meta.url);

const problems = [];
const expect = (fine, where, what) => fine || problems.push(`${where}: ${what}`);
const get = (path, headers = {}) => fetch(SITE + path, { redirect: "manual", headers }).catch(() => {
	console.error(`Nothing is running at ${SITE}. Start the site with \`npm run dev\` first.`);
	process.exit(1);
});
/** Does something with each of a list, some at once. */
const each = async (list, work) => {
	const queue = [...list];
	await Promise.all(Array.from({ length: 8 }, async () => {
		for (let one; (one = queue.shift()) !== undefined; ) await work(one);
	}));
};
const decode = (text) => text.replaceAll("&amp;", "&");
const local = (url) => url.replace(PUBLIC, "");

const map = await (await get("/sitemap.xml")).text();
const pages = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => local(url));
const pictures = new Set([...map.matchAll(/<image:loc>([^<]+)</g)].map(([, url]) => local(url)));
expect(pages.length > 40, "/sitemap.xml", `only ${pages.length} pages`);
const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
for (const path of pages) if (path.startsWith("/components/")) expect(readme.includes(`(${PUBLIC}${path})`), "README.md", `doesn't list ${path}`);

const dates = JSON.parse(readFileSync(DATES, "utf8"));
const links = new Map();
const seen = { title: new Map(), description: new Map() };
const today = new Date().toLocaleDateString("sv");
const changed = [];

await each(pages, async (path) => {
	const answer = await get(path);
	const html = await answer.text();
	const bad = (fine, what) => expect(fine, path, what);
	bad(answer.status === 200, `answers ${answer.status}`);
	bad(answer.headers.get("content-type") === "text/html; charset=utf-8", "is not sent as HTML");
	bad(/\baccept\b/i.test(answer.headers.get("vary") ?? ""), "doesn't vary by Accept");
	const canonical = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(([, url]) => url);
	bad(canonical.length === 1 && canonical[0] === PUBLIC + path, `has the canonical ${canonical.join(", ") || "of nothing"}`);
	bad(!/<meta name="robots" content="[^"]*noindex/.test(html), "asks not to be indexed");
	bad((html.match(/<h1[\s>]/g) ?? []).length === 1, "needs exactly one h1");
	const found = { title: /<title>([^<]+)</.exec(html)?.[1], description: /<meta name="description" content="([^"]+)"/.exec(html)?.[1] };
	for (const [name, value] of Object.entries(found)) {
		bad(value, `has no ${name}`);
		bad(!seen[name].has(value), `has the ${name} of ${seen[name].get(value)}`);
		seen[name].set(value, path);
	}
	const title = decode(found.title ?? "");
	bad(title.endsWith(" | Refract UI") && title.length <= 62, `has a title of ${title.length} letters, or one without the name at its end: ${title}`);
	const about = decode(found.description ?? "").replaceAll("&#x27;", "'");
	bad(about.length >= 130 && about.length <= 160, `has a description of ${about.length} letters`);
	bad(!/[\u2013\u2014]/.test(html), "has a long dash");
	const image = /<meta property="og:image" content="([^"]+)"/.exec(html)?.[1];
	bad(image, "has no picture for shared links");
	if (image) pictures.add(local(image));
	const [, json] = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html) ?? [];
	try {
		const graph = JSON.parse(json)["@graph"];
		const known = new Set(graph.map((thing) => thing["@id"]));
		const lost = [];
		const walk = (value, key) => {
			if (!value || typeof value !== "object") return;
			if (Object.keys(value).length === 1 && value["@id"] && !known.has(value["@id"])) lost.push(`${key} ${value["@id"]}`);
			for (const [name, inner] of Object.entries(value)) walk(inner, name);
		};
		walk(graph);
		bad(!lost.length, `structured data points at nothing: ${lost.join(", ")}`);
	} catch {
		bad(false, "has no readable structured data");
	}
	for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"#?]*)/g)) links.set(decode(href), path);

	const copy = await get(path, { Accept: "text/markdown" });
	const text = await copy.text();
	bad(copy.status === 200 && copy.headers.get("content-type")?.startsWith("text/markdown"), "has no Markdown");
	bad(/^# \S/m.test(text) && text.length > 300, "has almost nothing in its Markdown");
	const file = /<link rel="alternate" type="text\/markdown" href="([^"]+)"/.exec(html)?.[1];
	bad(file && (await (await get(local(file))).text()) === text, "links to other Markdown than it sends");

	const hash = createHash("sha256").update(`${found.title}\n${found.description}\n${text}`).digest("hex").slice(0, 12);
	if (dates[path]?.hash !== hash) {
		dates[path] = { day: today, hash };
		changed.push(path);
	}
});

for (const file of ["/llms.txt", "/llms-full.txt", "/robots.txt", "/api.md", "/.well-known/ai-catalog.json", "/.well-known/agent-skills/index.json", "/r/registry.json", "/favicon.ico", "/site.webmanifest"]) links.set(file, "the list of files");
for (const [, url] of (await (await get("/llms.txt")).text()).matchAll(/\]\(([^)]+)\)/g)) links.set(local(url), "/llms.txt");
for (const picture of pictures) links.set(picture, "a picture");
await each(links, async ([link, from]) => {
	const { status } = await get(link);
	expect(status === 200, from, `leads to ${link}, which answers ${status}`);
});

const { skills: [skill] } = await (await get("/.well-known/agent-skills/index.json")).json();
const skillText = await (await get(skill.url)).text();
expect(`sha256:${createHash("sha256").update(skillText).digest("hex")}` === skill.digest, skill.url, "isn't what its digest says");

for (const path of ["/no-such-page", "/components/no-such-page", "/a/b", "/.well-known/no-such-file", "/no-such-page.md"]) {
	const { status } = await get(path);
	expect(status === 404, path, `answers ${status} instead of 404`);
}
for (const [from, to] of [["/docs/", "/docs"], ["/Docs/Styling", "/docs/styling"], ["//docs", "/docs"], ["/md/docs", "/docs.md"]]) {
	const answer = await get(from);
	expect(answer.status === 301 && new URL(answer.headers.get("location"), SITE).pathname === to, from, `doesn't lead to ${to}`);
}

if (!process.argv.includes("--check")) {
	const kept = Object.fromEntries(pages.map((path) => [path, dates[path]]));
	writeFileSync(DATES, `${JSON.stringify(kept, null, "\t")}\n`);
	if (changed.length) console.log(`New day for ${changed.length} changed ${changed.length === 1 ? "page" : "pages"}.`);
}
if (problems.length) {
	console.error(problems.join("\n"));
	process.exitCode = 1;
} else console.log(`${pages.length} pages and ${links.size} links are fine.`);
