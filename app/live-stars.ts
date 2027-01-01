import { useSyncExternalStore } from "react";
import { useRouteLoaderData } from "react-router";
import { REPO } from "./site";
import { STARS_PATH } from "./stars";

/** What GitHub itself told this browser, and when. Every tab reads it. */
const TOLD = "refract-stars";
/** When someone went to GitHub from here, until their star shows. */
const WENT = "refract-star-went";
/** For so long the site's own count can still be behind what GitHub said, ms. */
const AHEAD = 10 * 60_000;
/** An open page asks again after this, ms. */
const FRESH = 60_000;
/** GitHub may need a moment to count a new star, ms. */
const TRIES = [0, 3000, 10_000, 30_000];

const API = `https://api.github.com/repos${new URL(REPO.url).pathname}`;

/** From this site, for this page. */
let own: number | undefined;
/** In place of storage where that is blocked. */
const memory = new Map<string, string>();
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((listen) => listen());

function read<T>(key: string): T | undefined {
	try {
		return JSON.parse(localStorage.getItem(key) ?? "null") ?? undefined;
	} catch {
		return memory.has(key) ? JSON.parse(memory.get(key)!) : undefined;
	}
}
function keep(key: string, value: unknown) {
	memory.set(key, JSON.stringify(value));
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {
		// Storage can be blocked. Then it counts for this tab only.
	}
}
function drop(key: string) {
	memory.delete(key);
	try {
		localStorage.removeItem(key);
	} catch {
		// As above.
	}
}

const recent = (at: number | undefined) => at !== undefined && Math.abs(Date.now() - at) < AHEAD;
function told() {
	const answer = read<{ stars: number; at: number }>(TOLD);
	return answer && typeof answer.stars === "number" && recent(answer.at) ? answer.stars : undefined;
}
const newest = () => told() ?? own;

const subscribe = (listen: () => void) => {
	listeners.add(listen);
	return () => void listeners.delete(listen);
};

/** How many stars there are on GitHub, or nothing if that isn't known. It changes while the page is open. */
export function useStars() {
	const first = useRouteLoaderData<{ stars?: number }>("root")?.stars;
	return useSyncExternalStore(subscribe, newest, () => undefined) ?? first;
}

/** To be called when someone follows a link to the repository, where they may leave a star. */
export const wentToStar = (stars: number | undefined) => keep(WENT, { at: Date.now(), stars });

/** Keeps the count up to date for as long as the page is open. Returns what stops it. */
export function watchStars() {
	let last = 0;
	let timer = 0;
	let asking = false;
	let stopped = false;

	const askSite = async () => {
		last = Date.now();
		try {
			const { stars } = await (await fetch(STARS_PATH)).json();
			if (typeof stars !== "number") return;
			own = stars;
			tell();
		} catch {
			// The number stays as it was.
		}
	};

	/** Only for who has just been at GitHub anyway. Nobody else's browser asks there. */
	const askGitHub = async (turn: number) => {
		const went = read<{ at: number; stars?: number }>(WENT);
		if (!went || !recent(went.at)) {
			drop(WENT);
			asking = false;
			return;
		}
		try {
			const answer = await fetch(API, { cache: "no-store" });
			if (!answer.ok) throw new Error(String(answer.status));
			const { stargazers_count: stars } = await answer.json();
			keep(TOLD, { stars, at: Date.now() });
			tell();
			if (stars !== went.stars) {
				drop(WENT);
				asking = false;
				return;
			}
		} catch {
			asking = false;
			void askSite();
			return;
		}
		const next = TRIES[turn + 1];
		if (stopped || next === undefined || document.visibilityState === "hidden") asking = false;
		else timer = window.setTimeout(() => void askGitHub(turn + 1), next);
	};

	const look = () => {
		if (document.visibilityState === "hidden") return;
		if (read(WENT)) {
			if (asking) return;
			asking = true;
			void askGitHub(0);
		} else if (Date.now() - last > FRESH) void askSite();
	};
	const heard = (event: StorageEvent) => {
		if (event.key === TOLD) tell();
	};

	look();
	document.addEventListener("visibilitychange", look);
	// A page that the back button brings back as it was left.
	window.addEventListener("pageshow", look);
	window.addEventListener("storage", heard);
	return () => {
		stopped = true;
		clearTimeout(timer);
		document.removeEventListener("visibilitychange", look);
		window.removeEventListener("pageshow", look);
		window.removeEventListener("storage", heard);
	};
}
