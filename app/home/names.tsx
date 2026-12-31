import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { ENTRIES, componentPath } from "~/previews";
import { loadScene } from "~/scenes";
import { COLUMN } from "./part";
import { Swing, startShader, still, type Shader } from "./shader";

/** Every component in one long sentence, and a lens that goes from name to name and lies down on each. */
const FRAGMENT = `
uniform sampler2D words;
uniform vec3 restColor;
uniform vec4 lens;
uniform float corner;
uniform float there;

float box(vec2 p) {
	vec2 q = abs(p - lens.xy) - lens.zw + corner;
	return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - corner;
}
// How much ink is at a place, and whether it belongs to the headline. The lens leaves out the commas.
vec2 read(vec2 p) {
	vec4 found = texture(words, p / size);
	return vec2(found.a, found.r);
}
float word(vec2 p) {
	vec4 found = texture(words, p / size);
	return found.a * (1. - found.g);
}
void main() {
	vec2 p = spot();
	float d = box(p);
	vec2 flat_ = read(p);
	vec3 page = mix(floorColor, mix(restColor, inkColor, flat_.y), flat_.x);
	if (there > .01 && d < 60.) {
		float shade = exp(-max(box(p - vec2(0., 9.)), 0.) / 13.) * mix(.13, .5, night) * there;
		// It fades out before the canvas ends.
		vec2 room = min(p, size - p);
		shade *= smoothstep(0., 26., min(room.x, room.y));
		page = mix(page, vec3(0., 0., .03), shade * step(0., d));
	}
	float inside = clamp(.5 - d * dpr, 0., 1.) * there;
	if (inside > 0.) {
		vec2 e = vec2(.75, 0.);
		vec2 n = normalize(vec2(box(p + e) - box(p - e), box(p + e.yx) - box(p - e.yx)) + 1e-5);
		float rim = min(lens.w * .36, 16.);
		float t = 1. - clamp(-d / rim, 0., 1.);
		vec2 to = -n * t * t * t * rim * 1.5 - (p - lens.xy) * .05;
		// A trace of color, only where the glass is steep.
		float split = t * t * .02;
		float one = word(p + to);
		float red = word(p + to * (1. - split));
		float blue = word(p + to * (1. + split));
		vec3 body = mix(vec3(1.), vec3(.135, .135, .145), night);
		vec3 glass = mix(body, inkColor, vec3(red, one, blue) * (1. - .8 * smoothstep(.1, .8, t)));
		float light = dot(n, normalize(vec2(-.45, -.9)));
		float edge = smoothstep(-2.2, -.4, d);
		glass += edge * mix(.0, .42, night) * (.25 + .75 * abs(light));
		glass -= (1. - night) * (edge * .1 + t * t * .07 * (1. - light) * .8);
		glass += night * t * t * .06 * (light + .4);
		page = mix(page, glass, inside);
	}
	color = vec4(page, 1.);
}`;

/** What the names look like away from the lens. Still 3 to 1 on the page, as large text needs. */
const REST = { light: [0.545, 0.553, 0.612], dark: [0.392, 0.392, 0.42] };

export default function Names() {
	const wall = useRef<HTMLDivElement>(null);
	const canvas = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const area = wall.current!;
		const element = canvas.current!;
		const calm = still();
		const names = [...area.querySelectorAll<HTMLElement>("a")];
		const [x, y, w, h] = [15, 15, 13, 13].map((pace) => new Swing(0, pace, 0.78)) as [Swing, Swing, Swing, Swing];
		const there = new Swing(0, 9, 1);
		const all = [x, y, w, h, there];
		let current: HTMLElement | null = null;
		let placed = false;
		let timer = 0;
		let turn = 0;

		const settle = () => {
			if (calm) for (const one of all) one.jump(one.target);
			shader?.wake();
		};
		/** Lies down on a name, leaning a little toward the pointer. */
		const lie = (name: HTMLElement, at?: PointerEvent) => {
			current = name;
			const base = area.getBoundingClientRect();
			const { left, top, width, height } = name.getBoundingClientRect();
			const lean = at ? [(at.clientX - left - width / 2) * 0.06, (at.clientY - top - height / 2) * 0.14] : [0, 0];
			x.target = left - base.left + width / 2 + lean[0]!;
			y.target = top - base.top + height / 2 + lean[1]!;
			w.target = width / 2 + height * 0.36;
			h.target = height * 0.6;
			if (!placed) for (const one of [x, y, w, h]) one.jump(one.target);
			placed = true;
			there.target = 1;
			settle();
		};
		// By itself it visits names in an order that crosses the wall.
		const wander = () => {
			clearInterval(timer);
			lie(current ?? names[Math.min(11, names.length - 1)]!);
			if (!calm) timer = window.setInterval(() => lie(names[(turn += 7) % names.length]!), 2100);
		};

		/** The words as a picture, each where the browser has put it. */
		const print = () => {
			const scale = Math.min(devicePixelRatio, 2);
			const base = area.getBoundingClientRect();
			const sheet = document.createElement("canvas");
			sheet.width = Math.round(base.width * scale);
			sheet.height = Math.round(base.height * scale);
			const ink = sheet.getContext("2d")!;
			ink.scale(scale, scale);
			for (const word of area.querySelectorAll<HTMLElement>("[data-word]")) {
				const style = getComputedStyle(word);
				ink.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
				ink.letterSpacing = style.letterSpacing;
				ink.fontKerning = "normal";
				ink.fillStyle = { ink: "#f00", mark: "#0f0" }[word.dataset.word!] ?? "#000";
				const box = word.getBoundingClientRect();
				const text = word.textContent!;
				const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = ink.measureText(text);
				ink.fillText(text, box.left - base.left, box.top - base.top + (box.height - up - down) / 2 + up);
			}
			shader?.picture(sheet);
			area.dataset.drawn = "";
			if (current) lie(current);
		};

		const shader: Shader | null = startShader(
			element,
			FRAGMENT,
			({ dt, set }) => {
				const busy = all.map((one) => one.step(dt)).some(Boolean);
				set("lens", [x.value, y.value, Math.max(1, w.value), Math.max(1, h.value)]);
				set("corner", Math.max(1, Math.min(w.value, h.value)));
				set("there", there.value);
				set("restColor", document.documentElement.classList.contains("dark") ? REST.dark : REST.light);
				return busy;
			},
			{ resized: () => print() },
		);
		if (!shader) return;
		wander();

		const move = (event: PointerEvent) => {
			if (event.pointerType === "touch") return;
			clearInterval(timer);
			const name = (event.target as Element).closest<HTMLElement>("a");
			if (name) return lie(name, event);
			// Between names it is a round loupe that follows.
			current = null;
			const base = area.getBoundingClientRect();
			const size = names[0]!.offsetHeight;
			x.target = event.clientX - base.left;
			y.target = event.clientY - base.top;
			w.target = h.target = size * 0.85;
			settle();
		};
		const focus = (event: FocusEvent) => {
			clearInterval(timer);
			const name = (event.target as Element).closest<HTMLElement>("a");
			if (name) lie(name);
		};
		const leave = () => wander();
		area.addEventListener("pointermove", move);
		area.addEventListener("pointerleave", leave);
		area.addEventListener("focusin", focus);
		return () => {
			clearInterval(timer);
			delete area.dataset.drawn;
			shader.remove();
			area.removeEventListener("pointermove", move);
			area.removeEventListener("pointerleave", leave);
			area.removeEventListener("focusin", focus);
		};
	}, []);

	return (
		<section id="all" className={`${COLUMN} pt-24 sm:pt-32`}>
			{/* The canvas reaches past the words, so the lens has room at the edges. */}
			<div ref={wall} className="group/wall relative -mx-7 px-8 pt-4 pb-14 text-[clamp(25px,min(4.3vw,6.6svh),84px)]/[1.16] font-semibold tracking-[-0.04em] select-none">
				<canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
				<div className="relative text-pretty group-data-drawn/wall:text-transparent">
					<h2 className="inline">
						{`${ENTRIES.length} Liquid Glass components for React:`.split(" ").map((word, i) => <span key={i}><span data-word="ink" className="inline-block">{word}</span> </span>)}
					</h2>
					<ul className="inline">
						{ENTRIES.map(({ id, title, scene }, i) => (
							<li key={id} className="inline"><span className="inline-block whitespace-nowrap">
								<Link prefetch="intent" to={componentPath(id)} onPointerEnter={() => loadScene(scene)} draggable={false} className="focus-ring inline-block rounded-full whitespace-nowrap text-muted group-data-drawn/wall:text-transparent"><span data-word="" className="inline-block">{title}</span></Link>
								<span aria-hidden="true" data-word="mark" className="inline-block text-muted group-data-drawn/wall:text-transparent">{i < ENTRIES.length - 1 ? "," : "."}</span></span>{" "}
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
