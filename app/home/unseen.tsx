import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowIcon } from "~/components/icons";
import { componentPath } from "~/previews";
import { COLUMN, Part } from "./part";
import { Swing, startShader, still, type Shader } from "./shader";

/**
 * Fine lines across the page, and glass that isn't drawn: only the way it bends the lines shows it. Two pieces are
 * enough for a control, its body and the part that moves.
 */
const FRAGMENT = `
uniform vec4 body;
uniform vec4 part;
uniform vec2 corners;
uniform vec3 hand;
uniform float pitch;

float box(vec2 p, vec4 b, float r) {
	vec2 q = abs(p - b.xy) - b.zw + r;
	return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r;
}
vec2 bend(vec2 p, vec4 b, float r, float rim, float power, float zoom) {
	float d = box(p, b, r);
	if (d >= 0.) return vec2(0.);
	vec2 e = vec2(.5, 0.);
	vec2 n = normalize(vec2(box(p + e, b, r) - box(p - e, b, r), box(p + e.yx, b, r) - box(p - e.yx, b, r)) + 1e-5);
	float t = 1. - clamp(-d / rim, 0., 1.);
	return -n * power * t * t * t - (p - b.xy) * zoom;
}
float lines(vec2 p) {
	vec2 q = p;
	float heavy = 0.;
	vec2 away = p - hand.xy;
	q -= away * .22 * hand.z * exp(-dot(away, away) / 16000.);
	if (box(p, body, corners.x) < 0.) {
		q += bend(p, body, corners.x, min(body.w * .5, 34.), min(body.w * .5, 34.) * 1.5, .12);
		heavy = .55;
	}
	if (box(p, part, corners.y) < 0.) {
		q += bend(p, part, corners.y, min(part.w * .55, 38.), min(part.w * .55, 38.) * 1.7, .4);
		heavy = 1.;
	}
	float u = dot(q, vec2(.5, .8660254)) / pitch;
	float off = abs(fract(u) - .5) * pitch;
	float half_ = .5 + heavy * .5;
	return (1. - smoothstep(half_ - .35, half_ + .35, off)) * mix(.42, 1., heavy);
}
void main() {
	vec2 p = spot();
	float s = .25 / dpr;
	float ink = (lines(p + vec2(-s, -s * .4)) + lines(p + vec2(s * .4, -s)) + lines(p + vec2(s, s * .4)) + lines(p + vec2(-s * .4, s))) * .25;
	// The field ends softly, toward the words.
	ink *= smoothstep(0., 90., size.y - p.y) * smoothstep(0., 40., p.y);
	color = vec4(inkColor * ink, ink);
}`;

interface Form {
	id: string;
	title: string;
	/** Work that doesn't show either, told while this one is there. */
	care: [name: string, what: string];
	/** Half width, half height and corner, in shares of the unit. */
	body: [number, number, number];
	part: [number, number, number];
	/** Where the part can be, and how far up or down. */
	stops: number[];
	y?: number;
	/** The part can rest anywhere between the first stop and the last. */
	free?: boolean;
}

const FORMS: Form[] = [
	{ id: "switch", title: "Switch", care: ["Keyboard and forms", "Every control works from the keyboard, and fields, switches and sliders are real form inputs."], body: [0.6, 0.31, 0.31], part: [0.33, 0.24, 0.24], stops: [-0.2, 0.2] },
	{ id: "slider", title: "Slider", care: ["People's own settings", "With less motion or less transparency chosen on the device, everything turns calm and solid."], body: [1.15, 0.05, 0.05], part: [0.27, 0.18, 0.18], stops: [-0.6, 0.35, -0.1], free: true },
	{ id: "tab-bar", title: "Tab bar", care: ["Ready before the script", "Pages render on the server, complete and in their final layout. The glass arrives on top."], body: [1.12, 0.24, 0.24], part: [0.37, 0.185, 0.185], stops: [-0.695, 0, 0.695] },
	{ id: "dialog", title: "Dialog", care: ["Your colors", "Colors, corners and fonts are CSS properties. Tailwind classes win over the library's styles."], body: [0.72, 0.41, 0.13], part: [0.28, 0.1, 0.1], stops: [0.35, -0.35], y: 0.22 },
];

export default function Unseen() {
	const canvas = useRef<HTMLCanvasElement>(null);
	const act = useRef<{ show: (index: number) => void } | null>(null);
	const [shown, setShown] = useState(0);

	useEffect(() => {
		const element = canvas.current!;
		const calm = still();
		// Center x and y, half width, half height, corner: first of the body, then of the part.
		const body = FORMS[0]!.body.map((share) => new Swing(share, 11, 0.72));
		const part = FORMS[0]!.part.map((share) => new Swing(share, 13, 0.72));
		const at = new Swing(FORMS[0]!.stops[0]!, 13, 0.7);
		const drop = new Swing(0, 11, 0.8);
		const hold = new Swing(1, 20, 0.6);
		const hand = { x: new Swing(0, 16, 1), y: new Swing(0, 16, 1), on: new Swing(0, 7, 1) };
		const all = [...body, ...part, at, drop, hold, hand.x, hand.y, hand.on];
		let form = FORMS[0]!;
		let index = 0;
		let stop = 0;
		// Plays by itself until somebody takes over.
		let playing = !calm;
		let clock = 0;
		let moved = false;
		let grip: { from: number; x: number; far: boolean } | null = null;
		let unit = 1;
		const middle = () => [element.clientWidth / 2, element.clientHeight * 0.47] as const;

		const settle = () => {
			if (calm) for (const one of all) one.jump(one.target);
			shader?.wake();
		};
		const go = (next: number) => {
			stop = next % form.stops.length;
			at.target = form.stops[stop]!;
			settle();
		};
		const show = (next: number) => {
			index = next;
			form = FORMS[next]!;
			form.body.forEach((share, i) => (body[i]!.target = share));
			form.part.forEach((share, i) => (part[i]!.target = share));
			drop.target = form.y ?? 0;
			clock = 0;
			moved = false;
			setShown(next);
			go(0);
		};

		const shader: Shader | null = startShader(element, FRAGMENT, ({ dt, w, h, set }) => {
			unit = Math.min(h * 0.78, w * (w < 640 ? 0.42 : 0.4));
			if (playing) {
				clock += dt;
				if (clock > 1.7 && !moved) {
					moved = true;
					go(stop + 1);
				}
				if (clock > 4) show((index + 1) % FORMS.length);
			}
			let busy = false;
			for (const one of all) busy = one.step(dt) || busy;
			const [x, y] = middle();
			const grow = hold.value;
			set("body", [x, y, body[0]!.value * unit, body[1]!.value * unit]);
			set("part", [x + at.value * unit, y + drop.value * unit, part[0]!.value * unit * grow, part[1]!.value * unit * grow]);
			set("corners", [Math.min(body[2]!.value, body[1]!.value, body[0]!.value) * unit, Math.min(part[2]!.value, part[1]!.value) * unit * grow]);
			set("hand", [hand.x.value, hand.y.value, hand.on.value]);
			set("pitch", w < 640 ? 5.5 : 11);
			return busy || playing;
		});
		if (!shader) return;
		act.current = {
			show(next) {
				playing = false;
				show(next);
			},
		};

		const place = (event: PointerEvent) => {
			const area = element.getBoundingClientRect();
			const [x, y] = middle();
			return { px: event.clientX - area.left, py: event.clientY - area.top, x: (event.clientX - area.left - x) / unit, y: (event.clientY - area.top - y) / unit };
		};
		const over = ({ x, y }: { x: number; y: number }) => Math.abs(x) < form.body[0] + 0.05 && Math.abs(y) < Math.max(form.body[1], form.part[1]) + 0.05;
		const range = () => [Math.min(...form.stops), Math.max(...form.stops)] as const;
		const move = (event: PointerEvent) => {
			const to = place(event);
			if (hand.on.value < 0.02) {
				hand.x.jump(to.px);
				hand.y.jump(to.py);
			}
			hand.x.target = to.px;
			hand.y.target = to.py;
			// Over the control the lines belong to the glass alone.
			hand.on.target = calm || event.pointerType === "touch" || over(to) ? 0 : 1;
			element.style.cursor = grip ? "grabbing" : over(to) ? "grab" : "";
			if (grip) {
				if (Math.abs(to.x - grip.x) > 0.02) grip.far = true;
				const [low, high] = range();
				at.target = Math.min(high, Math.max(low, grip.from + to.x - grip.x));
			}
			settle();
		};
		const down = (event: PointerEvent) => {
			const to = place(event);
			if (event.button || !over(to)) return;
			playing = false;
			element.setPointerCapture(event.pointerId);
			grip = { from: at.target, x: to.x, far: false };
			hold.target = 1.12;
			element.style.cursor = "grabbing";
			settle();
		};
		const up = (event: PointerEvent) => {
			if (!grip) return;
			const { far } = grip;
			grip = null;
			hold.target = 1;
			element.style.cursor = "grab";
			const near = (x: number) => form.stops.reduce((best, one, i) => (Math.abs(one - x) < Math.abs(form.stops[best]! - x) ? i : best), 0);
			const [low, high] = range();
			const { x } = place(event);
			if (!far && form.free) at.target = Math.min(high, Math.max(low, x));
			else if (!far) go(form.stops.length === 2 ? stop + 1 : near(x));
			else if (!form.free) go(near(at.target));
			settle();
		};
		const leave = () => {
			hand.on.target = 0;
			settle();
		};
		element.addEventListener("pointermove", move);
		element.addEventListener("pointerdown", down);
		element.addEventListener("pointerup", up);
		element.addEventListener("pointercancel", up);
		element.addEventListener("pointerleave", leave);
		return () => {
			act.current = null;
			shader.remove();
			element.removeEventListener("pointermove", move);
			element.removeEventListener("pointerdown", down);
			element.removeEventListener("pointerup", up);
			element.removeEventListener("pointercancel", up);
			element.removeEventListener("pointerleave", leave);
		};
	}, []);

	return (
		<Part wide title="Accessible React components, to the last detail" about="Nobody drew a control here. You only see it in the lines it bends, and you can still drag it. The rest of the work hides just as well.">
			<div className="relative h-[clamp(300px,48svh,460px)]">
				<canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full touch-pan-y" />
			</div>
			<div className={`${COLUMN} grid gap-x-10 gap-y-7 pt-4 sm:grid-cols-2 lg:grid-cols-4`}>
				{FORMS.map(({ id, title, care: [name, what] }, i) => (
					<div key={id} className="group/care px-1" data-shown={shown === i || undefined}>
						<h3>
							<button type="button" aria-pressed={shown === i} onClick={() => act.current?.show(i)} className="focus-ring rounded-md text-left text-[16px]/6 font-semibold text-muted transition-colors duration-300 hover:text-ink aria-pressed:text-ink">
								{name}
							</button>
						</h3>
						<p className="pt-1 text-[15px]/6 text-pretty text-muted transition-colors duration-300 group-data-shown/care:text-soft">{what}</p>
						<Link prefetch="intent" to={componentPath(id)} className="group focus-ring mt-2 inline-flex items-center gap-1.5 rounded-md text-[14px]/6 font-medium text-muted transition-colors duration-300 group-data-shown/care:text-ink hover:text-ink">
							{title}
							<ArrowIcon className="glide transition-[translate] group-hover:translate-x-0.5 motion-reduce:transition-none" />
						</Link>
					</div>
				))}
			</div>
		</Part>
	);
}
