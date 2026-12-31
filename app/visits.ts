import { RUNNERS, SITE, addCommand, type PackageManager } from "./site";

/** Where visits are counted: the owner's own Plausible. It sets no cookies. */
export const COUNTER = "https://analytics.wensity.com";
/** This site's script there. It is in every page, so it is no secret. */
export const COUNTER_SCRIPT = `${COUNTER}/js/pa-qOzMC4tzF0ByuPjg9hfEe.js`;

/** Both are answered by this site's own Worker (workers/visits.ts), so a page connects to no other host. */
export const SCRIPT_PATH = "/stats/script.js";
export const EVENT_PATH = "/stats/event";

/**
 * Starts the script once it is there. It counts moves between pages by itself. Only the real site is counted, no preview
 * and no copy of it. Forms aren't: the ones on this site are examples.
 */
export const START = `window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init({endpoint:"${EVENT_PATH}",formSubmissions:false,transformRequest:function(e){return location.host==="${new URL(SITE).host}"?e:null}})`;

type Count = (name: string, more: { url: string; props: Record<string, string> }) => void;

/**
 * Counts a copied text if it is the command that adds a component. It counts for the page of the component, wherever it was
 * copied: with this goal chosen, the list of pages in the statistics shows which components people want.
 */
export function countCopy(text: string) {
	const id = /\/r\/([\w-]+)$/.exec(text)?.[1];
	const manager = id && (Object.keys(RUNNERS) as PackageManager[]).find((one) => text === addCommand(id, one));
	if (manager) (globalThis as { plausible?: Count }).plausible?.("Copy command", { url: `${SITE}/components/${id}`, props: { component: id, manager } });
}
