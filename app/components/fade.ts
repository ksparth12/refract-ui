import { flushSync } from "react-dom";

/**
 * Makes a change to the whole page and cross-fades from what was there (app.css says how long).
 * Where the browser can't, or motion is unwanted, the change is made at once.
 */
export function fade(change: () => void) {
	if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
		change();
		return;
	}
	// A quick second change skips the first one's fade, which rejects this. That is fine.
	document.startViewTransition(() => flushSync(change)).ready.catch(() => {});
}
