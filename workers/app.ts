import { RouterContextProvider, createRequestHandler } from "react-router";
import { SITE, markdownPath } from "../app/site";
import { STARS_PATH, askStars } from "../app/stars";
import { newestStars, stars } from "./stars";
import { visits } from "./visits";

const requestHandler = createRequestHandler(
	() => import("virtual:react-router/server-build"),
	import.meta.env.MODE,
);

const { host: HOST } = new URL(SITE);

/** The one address of a page, if this is another for the same: `www`, `http`, a slash at the end, capitals. */
function rightAddress(url: URL) {
	const right = new URL(url);
	if (url.host === HOST || url.host === `www.${HOST}`) {
		right.protocol = "https:";
		right.host = HOST;
	}
	let path = url.pathname.replace(/\/{2,}/g, "/").replace(/(.)\/$/, "$1");
	if (/^\/(docs|components)(\/|$)/i.test(path)) path = path.toLowerCase();
	// Markdown has the address of its page. `/md` is only where the app makes it.
	if (path === "/md") path = "/index.md";
	else if (path.startsWith("/md/")) path = `${path.slice("/md".length)}.md`;
	right.pathname = path;
	return right.href === url.href ? undefined : right.href;
}

/** How much a request wants a type of file, from 0 to 1. */
function wants(accept: string, type: string) {
	const part = accept.split(",").find((one) => one.split(";")[0]!.trim().toLowerCase() === type);
	return part ? Number(/;\s*q=([\d.]+)/.exec(part)?.[1] ?? 1) : 0;
}

/** A page, which has HTML and Markdown at the same address. Files and data have a dot in their name. */
const isPage = (path: string) => !path.includes(".") && !path.startsWith("/r/") && !path.startsWith("/__") && !path.startsWith("/share/");

async function answer(request: Request, url: URL, context: RouterContextProvider) {
	const path = url.pathname;
	const accept = request.headers.get("Accept") ?? "";
	const asked = wants(accept, "text/markdown");
	const markdown = isPage(path) ? asked > 0 && asked >= wants(accept, "text/html") : path.endsWith(".md") && !path.startsWith("/.well-known/");
	if (!markdown) return requestHandler(request, context);
	const page = path.replace(/\.md$/, "").replace(/^\/index$/, "/");
	return requestHandler(new Request(new URL(`/md${page}`, url), request), context);
}

export default {
	async fetch(request, env, ctx) {
		// A secret, which not every copy of this site has.
		const token = (env as { GITHUB_TOKEN?: string }).GITHUB_TOKEN;
		const url = new URL(request.url);
		const reads = request.method === "GET" || request.method === "HEAD";
		const right = reads && rightAddress(url);
		if (right) return new Response(null, { status: 301, headers: { Location: right } });

		const counted = visits(request, url.pathname);
		if (counted) return counted;

		if (reads && url.pathname === STARS_PATH) return newestStars(token);

		const context = new RouterContextProvider();
		context.set(askStars, () => stars(ctx, token));
		const made = await (reads ? answer(request, url, context) : requestHandler(request, context));
		const response = new Response(made.body, made);
		const { headers } = response;
		if (isPage(url.pathname)) headers.append("Vary", "Accept");
		if (response.ok && headers.get("Content-Type")?.startsWith("text/html")) {
			// What else there is, for tools that read no HTML.
			headers.append("Link", `<${SITE}${markdownPath(url.pathname)}>; rel="alternate"; type="text/markdown"`);
			headers.append("Link", `<${SITE}/llms.txt>; rel="describedby"; type="text/plain"`);
			headers.append("Link", `<${SITE}/sitemap.xml>; rel="sitemap"; type="application/xml"`);
			headers.append("Link", `<${SITE}/.well-known/ai-catalog.json>; rel="ai-catalog"`);
		}
		headers.set("X-Content-Type-Options", "nosniff");
		headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
		headers.set("X-Frame-Options", "SAMEORIGIN");
		if (url.host === HOST) headers.set("Strict-Transport-Security", "max-age=31536000");
		// Cloudflare's own address for the Worker shows the same pages, and must not stand beside them in a search.
		if (url.host.endsWith(".workers.dev")) headers.set("X-Robots-Tag", "noindex");
		return response;
	},
} satisfies ExportedHandler<Env>;
