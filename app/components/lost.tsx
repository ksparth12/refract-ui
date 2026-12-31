import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowIcon, MoonIcon, SunIcon } from "./icons";
import { fade } from "./fade";
import { Mark } from "./logo";
import { useDark } from "./theme";
import { DOC_LIST, DOCS, LICENSE } from "~/docs";
import { ALL_PATH, ENTRIES, componentPath, findEntry } from "~/previews";

interface Way {
	title: string;
	to: string;
	/** A file, not a page of the app. */
	file?: boolean;
}

const doc = (path: string): Way => ({ title: DOC_LIST.find((one) => one.path === path)!.title, to: path });
const piece = (id: string): Way => ({ title: findEntry(id)!.title, to: componentPath(id) });

/** Which way is on which key. */
const ON: Record<string, Way> = {
	w: piece("switch"),
	e: { title: `All ${ENTRIES.length}`, to: ALL_PATH },
	t: piece("tab-bar"),
	i: doc(DOCS.installation.path),
	o: piece("dialog"),
	a: { title: "For AI tools", to: "/llms.txt", file: true },
	d: piece("date-picker"),
	g: doc(DOCS.glass.path),
	l: { title: "License", to: LICENSE.path },
	c: doc(DOCS.styling.path),
	b: piece("button"),
	n: doc(DOCS.introduction.path),
	m: piece("dropdown-menu"),
};
const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

const cap = "group/key focus-ring raised relative flex h-[clamp(64px,7.4cqw,104px)] flex-col items-start justify-between overflow-hidden rounded-[clamp(14px,1.5cqw,22px)] p-[clamp(8px,1cqw,14px)] text-left transition-[translate,scale,background-color] duration-100 hover:bg-raised-hover active:translate-y-0.5 active:scale-[0.97] data-down:translate-y-0.5 data-down:scale-[0.97] data-down:!bg-ink data-down:!bg-none data-down:text-floor motion-reduce:transition-none";
const Go = ({ way, ...rest }: { way: Way; className: string; children: ReactNode }) => (way.file ? <a href={way.to} {...rest} /> : <Link prefetch="intent" to={way.to} {...rest} />);
const label = "text-[clamp(11px,1.05cqw,15px)]/[1.2] font-medium";

/** For an address that leads nowhere: a keyboard whose keys are the ways on. Typing presses them, a click goes there. */
export function Lost() {
	const board = useRef<HTMLDivElement>(null);
	const [down, setDown] = useState<ReadonlySet<string>>(new Set());
	const dark = useDark();
	useEffect(() => {
		const change = (event: KeyboardEvent) => {
			if (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]")) return;
			const { top, bottom } = board.current!.getBoundingClientRect();
			const key = event.key.toLowerCase();
			if (event.type === "keydown" && (event.metaKey || event.ctrlKey || top > innerHeight || bottom < 0)) return;
			setDown((before) => {
				const next = new Set(before);
				if (event.type === "keydown") next.add(key);
				else next.delete(key);
				return next;
			});
		};
		const clear = () => setDown(new Set());
		addEventListener("keydown", change);
		addEventListener("keyup", change);
		addEventListener("blur", clear);
		return () => {
			removeEventListener("keydown", change);
			removeEventListener("keyup", change);
			removeEventListener("blur", clear);
		};
	}, []);
	const pressed = (key: string) => down.has(key) || undefined;
	const turn = () => {
		fade(() => document.documentElement.classList.toggle("dark", !dark));
		try {
			localStorage.setItem("refract-theme", dark ? "light" : "dark");
		} catch {
			// Storage can be blocked. The theme still changes for this visit.
		}
	};
	return (
		<div className="@container w-full">
			<div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 px-1 pb-[clamp(20px,3cqw,40px)]">
				<h1 className="text-[clamp(36px,6cqw,80px)]/[1] font-semibold tracking-[-0.045em]">Page not found.<br /><span className="text-muted">Your move.</span></h1>
				<p className="max-w-[300px] text-[15px]/6 text-pretty text-muted">This address leads nowhere, but every key with a name does. <span className="@max-3xl:hidden">Type to feel them, click to go.</span></p>
			</div>
				<div ref={board} className="grid grid-cols-3 @3xl:grid-cols-1 gap-[clamp(5px,0.6cqw,9px)] rounded-[clamp(24px,2.8cqw,40px)] bg-frame p-[clamp(6px,0.9cqw,13px)]">
					{ROWS.map((row) => (
						<div key={row} className="contents gap-[inherit] @3xl:flex @3xl:justify-center">
							{[...row].map((letter) => {
								const way = ON[letter];
								return way ? (
									<div key={letter} data-down={pressed(letter)} className="contents">
										<Go way={way} className={`${cap} @3xl:w-[calc((100%-9*clamp(5px,0.6cqw,9px))/10)] ${down.has(letter) ? "!bg-ink !bg-none !text-floor translate-y-0.5 scale-[0.97]" : ""}`}>
											<span aria-hidden="true" className="text-[clamp(15px,1.5cqw,21px)]/none font-semibold uppercase">{letter}</span>
											<span className={`${label} ${down.has(letter) ? "" : "text-soft"}`}>{way.title}</span>
										</Go>
									</div>
								) : (
									<span key={letter} aria-hidden="true" className={`flex h-[clamp(64px,7.4cqw,104px)] rounded-[clamp(14px,1.5cqw,22px)] p-[clamp(8px,1cqw,14px)] text-[clamp(15px,1.5cqw,21px)]/none font-semibold uppercase transition-[translate,scale,background-color,color] duration-100 @max-3xl:hidden @3xl:w-[calc((100%-9*clamp(5px,0.6cqw,9px))/10)] motion-reduce:transition-none ${down.has(letter) ? "translate-y-0.5 scale-[0.97] bg-ink text-floor" : "bg-floor/50 text-muted/70"}`}>{letter}</span>
								);
							})}
						</div>
					))}
					<div className="contents gap-[inherit] @3xl:grid @3xl:grid-cols-[minmax(0,2fr)_minmax(0,6.2fr)_minmax(0,2fr)]">
						<button type="button" onClick={turn} aria-pressed={dark} aria-label="Dark theme" className={cap}>
							<MoonIcon width={20} height={20} className="dark:hidden" /><SunIcon width={20} height={20} className="hidden dark:block" />
							<span className={`${label} text-soft`}>{dark ? "Light" : "Dark"}</span>
						</button>
						<Link to="/" aria-label="Refract UI, home" data-down={pressed(" ")} className={`${cap} !flex-row !items-center !justify-center gap-[0.35em] text-[clamp(22px,3cqw,42px)] font-semibold tracking-[-0.04em] @max-3xl:order-last @max-3xl:col-span-3`}>
							<Mark className="size-[1em]" /> Refract UI
						</Link>
						<Go way={{ title: "Install", to: "/docs/installation" }} className={`${cap} !bg-ink !bg-none !text-floor`}>
							<ArrowIcon width={20} height={20} />
							<span className={label}>Install</span>
						</Go>
					</div>
				</div>
		</div>
	);
}
