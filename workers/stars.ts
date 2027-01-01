import { REPO } from "../app/site";

const NAME = new URL(REPO.url).pathname.slice(1);
/** Where the count is kept between visits. Nothing answers there. */
const KEPT = `${REPO.url}/stars`;
const FRESH = 60_000;
/** How long a page may wait for its first count. After that it comes without, and the browser asks again. */
const PATIENCE = 900;

interface Known {
	stars: number;
	at: number;
}

const whole = (text: string | undefined) => (text ? Number(text) : undefined);

/**
 * The best one first. Without a token GitHub's API answers an address only 60 times an hour, and a Worker shares its address
 * with others, so it can refuse. With one it answers 5000 times (`npm run secret`). Its page has the same number. The last one is up to half an hour old. No source may be older than that:
 * one that kept its counts for hours made the number go back.
 */
const SOURCES: [url: string, type: string, read: (answer: string) => number | undefined][] = [
	[`https://api.github.com/repos/${NAME}`, "application/json", (answer) => JSON.parse(answer).stargazers_count],
	[REPO.url, "text/html", (answer) => whole(/"stargazerCount":(\d+)/.exec(answer)?.[1])],
	[`https://img.shields.io/github/stars/${NAME}.json`, "application/json", (answer) => whole(/^\d+$/.exec(JSON.parse(answer).value)?.[0])],
];

let known: Known | undefined;
/** When it was last asked for, so that many visits at once ask only once. */
let asked = 0;

const old = () => !known || Date.now() - known.at > FRESH;

/** What another copy of this Worker may have found out. */
async function recall() {
	const kept = await caches.default.match(KEPT).then((answer) => answer?.json<Known>()).catch(() => undefined);
	if (kept && kept.at > (known?.at ?? 0)) known = kept;
}

async function ask(token?: string) {
	asked = Date.now();
	for (const [url, type, read] of SOURCES) {
		try {
			const headers: Record<string, string> = { "User-Agent": "refract-ui-site", Accept: type };
			// For GitHub's API and nobody else.
			if (token && url.startsWith("https://api.github.com/")) headers.Authorization = `Bearer ${token}`;
			const answer = await fetch(url, { headers, signal: AbortSignal.timeout(2500) });
			if (!answer.ok) {
				await answer.body?.cancel();
				continue;
			}
			const stars = read(await answer.text());
			if (typeof stars !== "number") continue;
			known = { stars, at: Date.now() };
			await caches.default.put(KEPT, Response.json(known, { headers: { "Cache-Control": "public, max-age=2592000" } }));
			return;
		} catch {
			// The next one may know.
		}
	}
}

/** The stars for a page. It doesn't wait for a new count if there is one already: the browser asks for that (app/live-stars.ts). */
export async function stars(ctx: ExecutionContext, token?: string) {
	if (old()) await recall();
	if (old() && Date.now() - asked > 10_000) {
		const asking = ask(token);
		ctx.waitUntil(asking);
		if (!known) await Promise.race([asking, new Promise((done) => setTimeout(done, PATIENCE))]);
	}
	return known?.stars;
}

/** The stars for a page that is open already, at most a minute old as long as GitHub answers. */
export async function newestStars(token?: string) {
	if (old()) await recall();
	if (old() && Date.now() - asked > 10_000) await ask(token);
	return Response.json({ stars: known?.stars }, { headers: { "Cache-Control": "no-store" } });
}
