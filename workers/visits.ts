import { SITE } from "../app/site";
import { COUNTER, COUNTER_SCRIPT, EVENT_PATH, SCRIPT_PATH } from "../app/visits";

const { host: HOST } = new URL(SITE);
/** An event has a few hundred bytes. */
const LARGEST = 4096;

const empty = (status: number, headers?: Record<string, string>) => new Response(null, { status, headers: { "Cache-Control": "no-store", ...headers } });

/** The script, kept by Cloudflare close to the visitor. */
async function script(request: Request) {
	if (request.method !== "GET" && request.method !== "HEAD") return empty(405, { Allow: "GET, HEAD" });
	const answer = await fetch(COUNTER_SCRIPT, { cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": 14400, "300-599": 0 } }, signal: AbortSignal.timeout(5000) }).catch(() => undefined);
	if (!answer?.ok) return empty(502);
	return new Response(answer.body, {
		headers: {
			"Content-Type": "text/javascript; charset=utf-8",
			"Cache-Control": "public, max-age=14400, stale-while-revalidate=86400",
			"X-Content-Type-Options": "nosniff",
		},
	});
}

/**
 * Passes on one event. The counter knows visitors apart by their address and browser, and their country by the address. So
 * both have to be the visitor's own: otherwise everyone would be one person, in the place of this Worker, on one endless visit.
 */
async function event(request: Request) {
	if (request.method !== "POST") return empty(405, { Allow: "POST" });
	// Cloudflare sets it, so nobody can make it up.
	const address = request.headers.get("CF-Connecting-IP");
	if (!address || new URL(request.url).host !== HOST) return empty(202);
	const body = await request.text();
	if (body.length > LARGEST) return empty(413);
	try {
		if (JSON.parse(body).d !== HOST) return empty(400);
	} catch {
		return empty(400);
	}
	const answer = await fetch(`${COUNTER}/api/event`, {
		method: "POST",
		headers: { "Content-Type": "text/plain", "User-Agent": request.headers.get("User-Agent") ?? "", "X-Plausible-IP": address },
		body,
		signal: AbortSignal.timeout(5000),
	}).catch(() => undefined);
	if (!answer) return empty(502);
	await answer.body?.cancel();
	const dropped = answer.headers.get("X-Plausible-Dropped");
	return empty(answer.status, dropped ? { "X-Plausible-Dropped": dropped } : undefined);
}

/** Answers the two addresses for counting visits, and nothing else. */
export function visits(request: Request, path: string) {
	if (path === SCRIPT_PATH) return script(request);
	if (path === EVENT_PATH) return event(request);
}
