import { useEffect, useRef } from "react";
import { Mark } from "~/components/logo";
import { Stage } from "~/docs/parts";
import { FRAGMENT } from "~/home/cut";
import { startShader } from "~/home/shader";
import { DEMOS, ENTRIES, findEntry, type DemoEntry } from "~/previews";
import type { SceneId } from "~/scenes";

/*
 * The pictures for shared links. `npm run share` takes them. The one for a component fills itself in from its entry.
 * Its sizes follow the width, so the same picture in a narrower window shows the component larger.
 */

const Name = ({ className = "" }: { className?: string }) => <p className={`flex items-center gap-[0.3em] text-[2.9cqw] font-semibold tracking-[-0.025em] ${className}`}><Mark className="-mx-[0.12em] size-[1.25em]" />Refract UI</p>;

/** For the homepage: the letter of its first screen, from very near. */
export function Home() {
	const canvas = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const values = { middle: [985, 300], unit: 430, turn: [0.3, 0.5, 0.2], apart: 0, shine: 1 };
		const shader = startShader(canvas.current!, FRAGMENT, ({ set }) => {
			for (const [name, value] of Object.entries(values)) set(name, value);
			return false;
		}, { twice: true, fine: 2 });
		return () => shader?.remove();
	}, []);
	return (
		<>
			<canvas ref={canvas} className="absolute inset-0 size-full" />
			<div className="absolute bottom-12 left-14"><h1 className="text-[112px]/[1] font-semibold tracking-[-0.05em]">Refract UI</h1><p className="pt-3 text-[34px] font-medium">Liquid Glass UI components for React</p></div>
		</>
	);
}

const Piece = ({ id, scene, className }: { id: string; scene: SceneId; className: string }) => {
	const { Demo } = findEntry(id)!;
	return <Stage first scene={scene} className={className}><Demo /></Stage>;
};
/** For the page with all components. */
export const All = () => (
	<>
		<div className="absolute -top-10 left-[470px] grid w-[760px] grid-cols-2 gap-4">
			<div className="grid content-start gap-4"><Piece id="slider" scene="maple" className="h-[352px]" /><Piece id="switch" scene="stairs" className="h-[360px]" /></div>
			<div className="grid content-start gap-4"><Piece id="progress-bar" scene="boats" className="h-[270px]" /><Piece id="segmented-control" scene="coast" className="h-[440px]" /></div>
		</div>
		<div className="absolute inset-y-0 left-14 flex flex-col justify-between py-14">
			<Name className="text-[38px]!" />
			<div><p className="text-[210px]/[0.85] font-semibold tracking-[-0.06em]">{ENTRIES.length}</p><p className="pt-6 text-[38px]/[1.15] font-semibold tracking-[-0.025em]">Liquid Glass<br />components<br />for React</p></div>
		</div>
	</>
);

/** The next two of its group with another photo than its own and each other's. The large letters of display text don't fit there. */
function nextTo(entry: DemoEntry) {
	const group = DEMOS.find(({ items }) => items.includes(entry))!.items;
	const at = group.indexOf(entry);
	const others = [...group.slice(at + 1), ...group.slice(0, at)].filter(({ id, scene }) => scene !== entry.scene && id !== "glass-text");
	const first = others[0]!;
	return [first, others.find(({ scene }) => scene !== first.scene) ?? others[1]!];
}

/** Tiles on black, like the picture of all components: its own is whole, the next two come in at the edge. */
export function One({ entry }: { entry: DemoEntry }) {
	const { title, scene, Demo } = entry;
	const tile = "w-[49cqw] [&>div]:rounded-[2.4cqw]";
	return (
		<>
			<div className={`absolute top-[3.4cqw] left-[37.5cqw] ${tile}`}><Stage first scene={scene} className="h-[45.7cqw]"><Demo /></Stage></div>
			<div className={`absolute -top-[9cqw] left-[88cqw] grid gap-[1.5cqw] ${tile}`}>
				{nextTo(entry).map((one) => <Stage key={one.id} first scene={one.scene} className="h-[36cqw]"><one.Demo /></Stage>)}
			</div>
			<div className="absolute inset-y-0 left-[4.7cqw] flex w-[31cqw] flex-col justify-between py-[4.4cqw]">
				<Name />
				<div><h1 className="text-[6.1cqw]/[0.98] font-semibold tracking-[-0.045em]">{title}</h1><p className="pt-[1.7cqw] text-[2.5cqw]/[1.25] font-medium text-soft">Liquid Glass for React</p></div>
			</div>
		</>
	);
}
