import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Link } from "react-router";
import { Choice } from "~/components/choice";
import { CopyMark, useCopy } from "~/components/copy-button";
import { ArrowIcon } from "~/components/icons";
import { DOCS } from "~/docs";
import { useManager } from "~/docs/parts";
import bun from "~/managers/bun.svg";
import npm from "~/managers/npm.svg";
import pnpm from "~/managers/pnpm.svg";
import yarn from "~/managers/yarn.svg";
import { ENTRIES } from "~/previews";
import { RUNNERS, SITE, addCommand } from "~/site";
import { Part } from "./part";

const LAST = ENTRIES.length - 1;
const START = ENTRIES.findIndex(({ id }) => id === "switch");
const within = (at: number) => Math.min(LAST, Math.max(0, at));

/** The command itself, large, with a drum of names at its end. */
export default function Dial() {
	const [manager, setManager] = useManager();
	const [at, setAt] = useState(START);
	const [drag, setDrag] = useState<number | null>(null);
	const [touched, setTouched] = useState(false);
	const held = useRef<{ y: number; from: number; row: number; moved: boolean } | null>(null);
	const shown = drag ?? at;
	const { id } = ENTRIES[Math.round(shown)]!;
	const { copied, copy } = useCopy(addCommand(id, manager));

	// Turns by itself until somebody takes hold of it.
	useEffect(() => {
		if (touched || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const timer = setInterval(() => setAt((now) => (now >= LAST ? 0 : now + 1)), 1900);
		return () => clearInterval(timer);
	}, [touched]);

	const down = (event: PointerEvent<HTMLDivElement>) => {
		if (event.button) return;
		setTouched(true);
		const row = event.currentTarget.querySelector("li")!.offsetHeight;
		held.current = { y: event.clientY, from: at, row, moved: false };
		event.currentTarget.setPointerCapture(event.pointerId);
	};
	const move = (event: PointerEvent) => {
		const grip = held.current;
		if (!grip) return;
		const by = grip.y - event.clientY;
		if (Math.abs(by) > 4) grip.moved = true;
		if (grip.moved) setDrag(within(grip.from + by / grip.row));
	};
	const up = (event: PointerEvent<HTMLDivElement>) => {
		const grip = held.current;
		held.current = null;
		if (!grip) return;
		if (grip.moved) setAt(Math.round(drag ?? at));
		else {
			// A press on another name turns the drum to it.
			const box = event.currentTarget.getBoundingClientRect();
			setAt(within(at + Math.round((event.clientY - box.top - box.height / 2) / grip.row)));
		}
		setDrag(null);
	};
	const key = (event: KeyboardEvent) => {
		const next = { ArrowUp: at - 1, ArrowDown: at + 1, PageUp: at - 5, PageDown: at + 5, Home: 0, End: LAST }[event.key];
		if (next === undefined) return;
		event.preventDefault();
		setTouched(true);
		setAt(within(next));
	};

	return (
		<Part title="Add any component with shadcn" about="Turn the last word to what you need and copy the line. It installs the whole library, and writes one example that is yours to change.">
			<div data-command={addCommand(id, manager)} className="px-1">
				<div className="flex items-center font-mono text-[clamp(15px,4.05vw,54px)] leading-none font-medium tracking-[-0.04em] max-md:flex-col max-md:items-start max-md:text-[clamp(20px,6.4vw,44px)]">
					<div className="relative shrink-0 text-muted">
						<p className="pb-[0.7em] text-[0.5em] tracking-[-0.02em] md:absolute md:bottom-full">{RUNNERS[manager]} shadcn@latest add</p>
						<p className="flex h-[1.25em] items-center">{SITE}/r/</p>
					</div>
					<div
						role="spinbutton"
						tabIndex={0}
						aria-label="Component"
						aria-valuemin={1}
						aria-valuemax={ENTRIES.length}
						aria-valuenow={Math.round(shown) + 1}
						aria-valuetext={ENTRIES[Math.round(shown)]!.title}
						onKeyDown={key}
						onPointerDown={down}
						onPointerMove={move}
						onPointerUp={up}
						onPointerCancel={up}
						className="focus-ring relative h-[6.25em] min-w-0 flex-1 cursor-ns-resize touch-none overflow-hidden rounded-2xl select-none [mask-image:linear-gradient(transparent,black_38%,black_62%,transparent)] max-md:w-full max-md:flex-none max-md:text-[1.3em]"
					>
						<ul aria-hidden="true" className={`absolute inset-x-0 top-1/2 -mt-[0.625em] ${drag === null ? "spring transition-transform" : ""}`} style={{ transform: `translateY(${-shown * 1.25}em)` }}>
							{ENTRIES.map((entry, i) => (
								<li key={entry.id} className={`flex h-[1.25em] items-center whitespace-nowrap transition-colors duration-300 ${i === Math.round(shown) ? "text-ink" : "text-muted/60"}`}>{entry.id}</li>
							))}
						</ul>
					</div>
				</div>
				<div className="flex flex-wrap items-center gap-x-5 gap-y-4 pt-8">
					<button type="button" onClick={copy} className="focus-ring glide flex h-12 items-center gap-2.5 rounded-2xl bg-ink px-5 text-[15px] font-medium text-floor transition-[scale,opacity] hover:opacity-90 active:scale-[0.98]">
						<span className="grid"><CopyMark copied={copied} /></span>
						<span className="grid text-left">
							<span className={`col-start-1 row-start-1 ${copied ? "invisible" : ""}`}>Copy the line</span>
							<span aria-live="polite" className="col-start-1 row-start-1">{copied && "Copied"}</span>
						</span>
					</button>
					<Choice label="Package manager" value={manager} options={{ npm: "npm", pnpm: "pnpm", yarn: "Yarn", bun: "Bun" }} icons={{ npm, pnpm, yarn, bun }} onChange={setManager} />
					<Link prefetch="intent" to={DOCS.installation.path} className="group focus-ring flex h-10 items-center gap-2 rounded-md text-[15px] font-medium text-muted transition-colors hover:text-ink">
						Installation steps
						<ArrowIcon className="glide transition-[translate] group-hover:translate-x-0.5 motion-reduce:transition-none" />
					</Link>
					<p className="text-[14px]/6 text-muted md:ml-auto">Writes <span className="font-mono text-[13px] text-soft">components/glass/{id}.tsx</span></p>
				</div>
			</div>
		</Part>
	);
}
