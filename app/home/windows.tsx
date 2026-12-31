import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowIcon } from "~/components/icons";
import { Stage } from "~/docs/parts";
import { componentPath, findEntry } from "~/previews";
import { SCENES, loadScene, scenePath, smallPath, type SceneId } from "~/scenes";
import { Part } from "./part";

/** One photo each, with the component that shows in it once it is open. */
const VIEWS: [scene: SceneId, id: string][] = [
	["blacksand", "context-menu"],
	["stairs", "switch"],
	["koi", "tabs"],
	["ridges", "checkbox"],
	["maple", "slider"],
	["wave", "select"],
	["facade", "progress-bar"],
	["leaves", "button"],
	["boats", "card"],
];

/** How long a window takes to open, ms. */
const PACE = 620;

/** A row of tall narrow windows. One is open, and in it is a component on that photo. */
export default function Windows() {
	const [open, setOpen] = useState(4);
	// Glass comes in once its window has stopped growing.
	const [ready, setReady] = useState<number | null>(null);
	const rest = useRef(0);
	const row = useRef<HTMLDivElement>(null);
	// Nothing large loads before the reader is about a screen away. Until then small copies stand in.
	const [near, setNear] = useState(false);
	const [sharp, setSharp] = useState<ReadonlySet<SceneId>>(new Set());
	useEffect(() => {
		const watch = new IntersectionObserver(([entry]) => entry!.isIntersecting && setNear(true), { rootMargin: "100% 0px" });
		watch.observe(row.current!);
		return () => watch.disconnect();
	}, []);
	useEffect(() => {
		if (!near) return;
		let here = true;
		for (const [scene] of VIEWS) loadScene(scene).then(() => here && setSharp((before) => new Set(before).add(scene)));
		return () => void (here = false);
	}, [near]);
	useEffect(() => {
		if (!near) return;
		let here = true;
		const wait = new Promise((done) => setTimeout(done, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : PACE));
		Promise.all([wait, loadScene(VIEWS[open]![0])]).then(() => here && setReady(open));
		return () => void (here = false);
	}, [near, open]);
	useEffect(() => () => clearTimeout(rest.current), []);

	const show = (index: number) => {
		clearTimeout(rest.current);
		if (index === open) return;
		setReady(null);
		setOpen(index);
	};
	const entry = findEntry(VIEWS[open]![1])!;
	// A phone has room for five: the open one and those around it.
	const first = Math.min(Math.max(open - 2, 0), VIEWS.length - 5);

	return (
		<Part wide title="The Liquid Glass effect on any background" about="Glass bends whatever it lies on, and stays easy to read on all of it. Pick a window.">
			<div className="mx-auto flex w-full max-w-[1920px] flex-col px-2 sm:px-3">
				<div ref={row} className="@container flex h-[clamp(440px,64svh,640px)] gap-1.5 sm:gap-2">
					{VIEWS.map(([scene, id], i) => {
						const is = i === open;
						const { Demo, title } = findEntry(id)!;
						return (
							<div
								key={scene}
								onPointerEnter={(event) => {
									loadScene(scene);
									// Passing over a window on the way to another one doesn't open it.
									clearTimeout(rest.current);
									if (event.pointerType === "mouse") rest.current = window.setTimeout(show, 110, i);
								}}
								onPointerLeave={() => clearTimeout(rest.current)}
								style={{ flexGrow: is ? 13 : 1, transitionDuration: `${PACE}ms` }}
								className={`relative min-w-0 basis-0 overflow-hidden rounded-2xl transition-[flex-grow] ease-[cubic-bezier(0.3,0.9,0.25,1)] motion-reduce:transition-none sm:rounded-3xl ${i < first || i > first + 4 ? "max-sm:hidden" : ""}`}
							>
								{/* As wide as an open window at all times, so the photo stands still while its window grows. */}
								<img
									src={sharp.has(scene) ? scenePath(scene) : smallPath(scene)}
									alt={SCENES[scene]}
									className="absolute top-0 left-1/2 h-full w-[calc((100cqw-24px)*13/17)] max-w-none -translate-x-1/2 object-cover sm:w-[calc((100cqw-64px)*13/21)]"
									style={{ background: `url(${smallPath(scene)}) center / cover` }}
								/>
								{is && ready === i ? (
									<div className="absolute inset-0 animate-[fade-in_0.35s_ease-out] motion-reduce:animate-none [&>div]:h-full [&>div]:rounded-[inherit]">
										<Stage scene={scene} first className="h-full">
											<Demo />
										</Stage>
									</div>
								) : (
									<button type="button" aria-label={`Show ${title}`} onFocus={() => loadScene(scene)} onClick={() => show(i)} className="focus-ring absolute inset-0 rounded-[inherit] -outline-offset-4" />
								)}
							</div>
						);
					})}
				</div>
				<p aria-live="polite" className="px-3 pt-4 text-[14px] sm:px-4">
					<Link prefetch="intent" to={componentPath(entry.id)} className="group focus-ring inline-flex items-center gap-1.5 rounded-md font-medium">
						{entry.title}
						<ArrowIcon className="glide text-muted transition-[translate,color] group-hover:translate-x-0.5 group-hover:text-ink motion-reduce:transition-none" />
					</Link>
				</p>
			</div>
		</Part>
	);
}
