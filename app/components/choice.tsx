import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { Look } from "~/routes/shell";

/** How far the pointer moves before a press is a drag, px. */
const SLACK = 4;

/**
 * One choice of a few, in a well. The options share one size, so the raised piece slides by whole
 * steps, and can be dragged between them. With icons, the words are only their names. When
 * bare it has no well of its own, for a place that is one already.
 */
export function Choice<T extends string>({ label, value, options, onChange, icons, bare }: {
	label: string;
	value: T;
	options: Record<T, string>;
	onChange: (value: T) => void;
	icons?: Record<T, string>;
	bare?: boolean;
}) {
	const entries = Object.entries(options) as [T, string][];
	// What was just picked shows before the change itself, which can rebuild a whole preview.
	const [next, setNext] = useState<T | null>(null);
	const [drag, setDrag] = useState<number | null>(null);
	const press = useRef<{ x: number; from: number; step: number; moved: boolean; to: number } | null>(null);
	const dragged = useRef(false);
	const later = useRef(0);
	const shown = next ?? value;
	const index = entries.findIndex(([key]) => key === shown);
	const share = `calc((100% - 4px) / ${entries.length})`;

	useEffect(() => {
		// Unless another choice is on its way already.
		if (!later.current) setNext(null);
	}, [value]);
	useEffect(() => () => cancelAnimationFrame(later.current), []);

	const choose = (key: T) => {
		if (key === shown) return;
		cancelAnimationFrame(later.current);
		setNext(key);
		// Once the piece is on its way, the browser moves it on its own, however busy the page is.
		later.current = requestAnimationFrame(() => {
			later.current = requestAnimationFrame(() => {
				later.current = 0;
				onChange(key);
			});
		});
	};

	const down = (event: PointerEvent<HTMLDivElement>) => {
		dragged.current = false;
		if (event.button || !event.isPrimary) return;
		const step = (event.currentTarget.clientWidth - 4) / entries.length;
		const on = Math.floor((event.clientX - event.currentTarget.getBoundingClientRect().left - 2) / step);
		// Only the raised piece can be dragged.
		if (on === index) press.current = { x: event.clientX, from: index, step, moved: false, to: index };
	};
	const move = (event: PointerEvent<HTMLDivElement>) => {
		const held = press.current;
		if (!held) return;
		// Let go of outside, before it was a drag.
		if (event.type === "pointermove" && !event.buttons) {
			press.current = null;
			setDrag(null);
			return;
		}
		const by = event.clientX - held.x;
		if (!held.moved) {
			if (Math.abs(by) < SLACK) return;
			held.moved = true;
			event.currentTarget.setPointerCapture(event.pointerId);
		}
		held.to = Math.min(entries.length - 1, Math.max(0, held.from + by / held.step));
		setDrag(held.to);
	};
	const up = (event: PointerEvent<HTMLDivElement>) => {
		if (event.type === "pointerup") move(event);
		const held = press.current;
		press.current = null;
		if (!held?.moved) return;
		// The click that may follow is part of the drag.
		dragged.current = true;
		setTimeout(() => (dragged.current = false));
		setDrag(null);
		if (event.type === "pointerup") choose(entries[Math.round(held.to)]![0]);
	};

	return (
		<div
			role="group"
			aria-label={label}
			onPointerDown={down}
			onPointerMove={move}
			onPointerUp={up}
			onPointerCancel={up}
			className={`relative grid touch-pan-y auto-cols-fr grid-flow-col rounded-xl p-0.5 select-none ${bare ? "w-max" : "well"}`}
		>
			<span
				aria-hidden="true"
				className={`raised absolute top-0.5 bottom-0.5 left-0.5 rounded-[10px] will-change-transform ${drag === null ? "spring transition-transform" : ""}`}
				style={{ width: share, transform: `translateX(${(drag ?? index) * 100}%)` }}
			/>
			{entries.map(([key, text], i) => (
				<button
					key={key}
					type="button"
					aria-pressed={drag === null ? key === shown : i === Math.round(drag)}
					aria-label={icons && text}
					title={icons && text}
					onClick={() => {
						if (!dragged.current) choose(key);
					}}
					className={`group focus-ring glide relative flex h-7 items-center justify-center rounded-[10px] text-[13px] font-medium whitespace-nowrap text-muted transition-colors hover:text-ink aria-pressed:text-ink ${icons ? "px-2" : "px-3"}`}
				>
					{icons ? <img src={icons[key]} alt="" className="size-4" /> : text}
				</button>
			))}
		</div>
	);
}

/** The kind of glass the previews show. It changes in place by itself. */
export function LookChoices({ look, setLook, titled }: { look: Look; setLook: (change: Partial<Look>) => void; titled?: boolean }) {
	return (
		<div>
			{titled && <p className="pb-2 text-xs font-medium text-muted">Material</p>}
			<Choice label="Material" value={look.material} options={{ regular: "Regular", clear: "Clear" }} onChange={(material) => setLook({ material })} />
		</div>
	);
}
