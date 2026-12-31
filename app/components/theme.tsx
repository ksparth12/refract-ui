import { useSyncExternalStore } from "react";
import { fade } from "./fade";
import { MoonIcon, SunIcon } from "./icons";

const KEY = "refract-theme";

/** Applies the saved theme before the first paint, so a page never flashes the wrong one. */
export function ThemeScript() {
	const code = `try{document.documentElement.classList.toggle("dark",localStorage.getItem("${KEY}")==="dark")}catch{}`;
	return <script dangerouslySetInnerHTML={{ __html: code }} />;
}

/** The class on <html> is the source of truth; other open tabs follow what is saved. */
function subscribe(notify: () => void) {
	const onStorage = (event: StorageEvent) => {
		if (event.key === KEY) document.documentElement.classList.toggle("dark", event.newValue === "dark");
	};
	const watch = new MutationObserver(notify);
	watch.observe(document.documentElement, { attributeFilter: ["class"] });
	window.addEventListener("storage", onStorage);
	return () => {
		watch.disconnect();
		window.removeEventListener("storage", onStorage);
	};
}

export const useDark = () =>
	useSyncExternalStore(
		subscribe,
		() => document.documentElement.classList.contains("dark"),
		() => false,
	);

export function ThemeToggle() {
	const dark = useDark();
	const toggle = () => {
		fade(() => document.documentElement.classList.toggle("dark", !dark));
		try {
			localStorage.setItem(KEY, dark ? "light" : "dark");
		} catch {
			// Storage can be blocked. The theme still changes for this visit.
		}
	};
	return (
		<button type="button" onClick={toggle} aria-label="Dark theme" aria-pressed={dark} className="button">
			<MoonIcon className="dark:hidden" />
			<SunIcon className="hidden dark:block" />
		</button>
	);
}
