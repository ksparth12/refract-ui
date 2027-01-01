/** Raise it to show every hint once more to everybody, also to who has seen them. Nothing else that is kept changes. */
const ROUND = 2;
const kept = (key: string) => `${key}-${ROUND}`;

/** Kept once a star was asked for or its link was followed. Nobody is asked after that. */
export const STAR_KEY = "refract-star-hint";

/** The same for the link to X. */
export const FOLLOW_KEY = "refract-follow-hint";

/** Sent to a hint that is there, when another one is more to the point. */
export const MAKE_WAY = "refract-make-way";

/** Keeps that a component was looked at, and returns how many were so far, over all visits. */
export function lookedAt(id: string) {
	const key = kept("refract-looked-at");
	try {
		const ids = new Set((localStorage.getItem(key) ?? "").split(" ").filter(Boolean)).add(id);
		// More than a few are never asked for.
		if (ids.size <= 5) localStorage.setItem(key, [...ids].join(" "));
		return ids.size;
	} catch {
		return 0;
	}
}

/** True the first time it is asked for a key in this browser, and once more after unlessSeen(). Where storage is blocked never, or a hint would come back on every visit. */
export function once(key: string) {
	try {
		const last = localStorage.getItem(kept(key));
		if (last && last !== "again") return false;
		localStorage.setItem(kept(key), last ? "twice" : "seen");
		return true;
	} catch {
		return false;
	}
}

/** So long a hint has to be there to count as seen, ms. */
const SEEN = 2500;

/** For a hint that went because the page changed: if nobody had the time to see it, it may come once more. Returns whether it may. */
export function unlessSeen(key: string, since: number) {
	if (Date.now() - since >= SEEN) return false;
	try {
		// Only one more time, or it would follow someone in a hurry from page to page.
		if (localStorage.getItem(kept(key)) !== "seen") return false;
		localStorage.setItem(kept(key), "again");
		return true;
	} catch {
		return false;
	}
}

/**
 * Runs once an element has been in view for a while without a break. A tab in the background, a place further up the page
 * and a sidebar that isn't there don't count. Returns what stops it.
 */
export function whenSeen(element: Element, ms: number, run: () => void) {
	let timer = 0;
	let inView = false;
	const check = () => {
		clearTimeout(timer);
		if (inView && document.visibilityState === "visible") timer = window.setTimeout(() => (stop(), run()), ms);
	};
	const watch = new IntersectionObserver((changes) => {
		inView = changes.at(-1)!.isIntersecting;
		check();
	}, { threshold: 0.5 });
	const stop = () => {
		clearTimeout(timer);
		watch.disconnect();
		document.removeEventListener("visibilitychange", check);
	};
	watch.observe(element);
	document.addEventListener("visibilitychange", check);
	return stop;
}

// While working on the site, every reload is a first visit. None of this gets into the built site.
if (import.meta.env.DEV && typeof window !== "undefined") {
	try {
		for (const key of Object.keys(localStorage)) if (/^refract-(.+-hint|looked-at)(-\d+)?$/.test(key)) localStorage.removeItem(key);
		// To look at one of the later hints at once: /components/button?hint=x or ?hint=star.
		const wanted = new URLSearchParams(location.search).get("hint");
		if (wanted) {
			once("refract-sidebar-hint");
			if (wanted === "x") once(STAR_KEY);
			localStorage.setItem(kept("refract-looked-at"), wanted === "x" ? "1 2 3 4" : "1 2");
		}
	} catch {
		// Storage can be blocked. Then there are no hints either.
	}
}
