import { REPO } from "../app/site";

const NAME = new URL(REPO.url).pathname.slice(1);
/** Where the count is kept between visits. Nothing answers there. */
const KEPT = `${REPO.url}/stars`;
const FRESH = 5 * 60_000;

interface Known {
	stars: number;
	at: number;
}

/** GitHub answers an address only so often, and a Worker shares its address with others. Then a public copy of its counts helps. */
const SOURCES: [url: string, read: (answer: any) => unknown][] = [
	[`https://api.github.com/repos/${NAME}`, (answer) => answer.stargazers_count],
	[`https://ungh.cc/repos/${NAME}`, (answer) => answer.repo?.stars],
];

let known: Known | undefined;
/** When it was last asked for, so that many visits at once ask only once. */
let asked = 0;

async function ask(): Promise<number | undefined> {
	asked = Date.now();
	for (const [url, read] of SOURCES) {
		try {
			const answer = await fetch(url, { headers: { "User-Agent": "refract-ui-site", Accept: "application/json" }, signal: AbortSignal.timeout(800) });
			const stars = answer.ok ? read(await answer.json()) : undefined;
			if (!answer.ok) await answer.body?.cancel();
			if (typeof stars !== "number") continue;
			known = { stars, at: Date.now() };
			await caches.default.put(KEPT, Response.json(known, { headers: { "Cache-Control": "public, max-age=2592000" } }));
			return stars;
		} catch {
			// The next one may know.
		}
	}
}

/** The stars on GitHub, at most some minutes old. An older count is shown at once, and a new one is fetched for the next visit. */
export async function stars(ctx: ExecutionContext) {
	const old = (now: Known | undefined) => !now || Date.now() - now.at > FRESH;
	if (old(known)) {
		const kept = await caches.default.match(KEPT).then((answer) => answer?.json<Known>()).catch(() => undefined);
		if (kept && kept.at > (known?.at ?? 0)) known = kept;
	}
	if (old(known) && Date.now() - asked > 60_000) {
		const asking = ask();
		if (!known) return asking;
		ctx.waitUntil(asking);
	}
	return known?.stars;
}
