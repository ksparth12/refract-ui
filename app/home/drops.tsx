import { useEffect, useRef } from "react";
import { Part } from "./part";
import { startShader, still } from "./shader";
import { smallPath } from "~/scenes";
import { photoFor } from "./photo";

const COUNT = 7;

/** Drops of clear glass on a photo. Where two come close, they become one. */
const FRAGMENT = `
uniform sampler2D photo;
uniform float shown;
uniform float drops[${COUNT * 3}];

float join(float a, float b, float k) {
	float h = max(k - abs(a - b), 0.) / k;
	return min(a, b) - h * h * k * .25;
}
float field(vec2 p) {
	float d = 1e4;
	for (int i = 0; i < ${COUNT}; i++) d = join(d, length(p - vec2(drops[i * 3], drops[i * 3 + 1])) - drops[i * 3 + 2], 70.);
	return d;
}
vec3 seen(vec2 p) { return texture(photo, (p - size * .5) / (max(size.x / 1.5, size.y) * vec2(1.5, 1.)) + .5).rgb; }
void main() {
	vec2 p = spot();
	float d = field(p);
	vec3 c = seen(p);
	// The shadow falls a little below.
	c *= 1. - .34 * exp(-max(field(p - vec2(0., 16.)), 0.) / 20.);
	if (d < 1.) {
		vec2 e = vec2(1., 0.);
		vec2 n = normalize(vec2(field(p + e) - field(p - e), field(p + e.yx) - field(p - e.yx)) + 1e-5);
		float t = 1. - clamp(-d / 46., 0., 1.);
		float push = 78. * t * t * t;
		vec3 g = vec3(seen(p - n * push * .94).r, seen(p - n * push).g, seen(p - n * push * 1.06).b);
		g = g * 1.05 + .035;
		// Light from the top left, and a fainter one that has passed through.
		float edge = exp(-abs(d + 1.6) / 1.5);
		float side = dot(n, normalize(vec2(-.55, -.84)));
		g += edge * (.75 * pow(max(side, 0.), 2.) + .42 * pow(max(-side, 0.), 2.) + .1);
		g += .16 * t * t * max(side, 0.);
		c = mix(c, g, clamp(.5 - d, 0., 1.));
	}
	color = vec4(c, 1.) * shown;
}`;

/** Place in shares of the canvas, and size in shares of the unit. */
const START: [x: number, y: number, r: number][] = [[0.22, 0.42, 1], [0.355, 0.56, 0.62], [0.55, 0.34, 0.8], [0.7, 0.62, 1.12], [0.82, 0.42, 0.56], [0.1, 0.78, 0.46], [0.5, 0.82, 0.4]];

export default function Drops() {
	const canvas = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const element = canvas.current!;
		const calm = still();
		const drops = START.map(([x, y, r]) => ({ x, y, r, vx: 0, vy: 0 }));
		const flat = new Array<number>(COUNT * 3).fill(0);
		let [w, h] = [0, 0];
		let shown = 0;
		let time = 0;
		let held: { drop: (typeof drops)[number]; dx: number; dy: number; x: number; y: number } | null = null;

		const shader = startShader(element, FRAGMENT, ({ dt, set }) => {
			time += dt;
			let moving = false;
			drops.forEach((drop, i) => {
				if (held?.drop === drop) {
					// It follows a little late, so it can be thrown.
					const pull = 1 - Math.exp(-dt * 22);
					const [x, y] = [drop.x, drop.y];
					drop.x += (held.x + held.dx - drop.x) * pull;
					drop.y += (held.y + held.dy - drop.y) * pull;
					if (dt > 0) [drop.vx, drop.vy] = [(drop.x - x) / dt, (drop.y - y) / dt];
				} else {
					if (!calm) {
						drop.vx += Math.sin(time * 0.31 + i * 2.1) * 9 * dt;
						drop.vy += Math.cos(time * 0.27 + i * 1.7) * 9 * dt;
					}
					const slow = Math.exp(-dt * (calm ? 9 : 0.9));
					drop.vx *= slow;
					drop.vy *= slow;
					drop.x += drop.vx * dt;
					drop.y += drop.vy * dt;
				}
				for (const [at, speed, far] of [["x", "vx", w], ["y", "vy", h]] as const) {
					const edge = Math.min(drop.r * 0.8, far / 2);
					const inside = Math.min(far - edge, Math.max(edge, drop[at]));
					if (inside !== drop[at]) {
						drop[at] = inside;
						drop[speed] *= -0.55;
					}
				}
				if (Math.hypot(drop.vx, drop.vy) > 1) moving = true;
				flat.splice(i * 3, 3, drop.x, drop.y, drop.r);
			});
			set("drops", flat);
			set("shown", shown);
			return !calm || moving || held !== null;
		}, {
			resized() {
				const [oldW, oldH] = [w || 1, h || 1];
				w = element.clientWidth;
				h = element.clientHeight;
				const unit = Math.min(130, w * 0.15);
				drops.forEach((drop, i) => {
					drop.x *= w / oldW;
					drop.y *= h / oldH;
					drop.r = START[i]![2] * unit;
				});
			},
		});
		if (!shader) return;
		const off = photoFor(element, "koi", (image) => {
			shown = 1;
			shader.picture(image, "photo");
		});
		const at = (event: PointerEvent) => {
			const { left, top } = element.getBoundingClientRect();
			return [event.clientX - left, event.clientY - top] as const;
		};
		const under = (x: number, y: number) => drops.find((drop) => Math.hypot(drop.x - x, drop.y - y) < drop.r + 12);
		const down = (event: PointerEvent) => {
			const [x, y] = at(event);
			const drop = under(x, y);
			if (!drop || event.button) return;
			element.setPointerCapture(event.pointerId);
			held = { drop, dx: drop.x - x, dy: drop.y - y, x, y };
			element.style.cursor = "grabbing";
			shader.wake();
		};
		const move = (event: PointerEvent) => {
			const [x, y] = at(event);
			if (held) [held.x, held.y] = [x, y];
			else element.style.cursor = under(x, y) ? "grab" : "";
		};
		const up = () => {
			held = null;
			element.style.cursor = "";
			shader.wake();
		};
		element.addEventListener("pointerdown", down);
		element.addEventListener("pointermove", move);
		element.addEventListener("pointerup", up);
		element.addEventListener("pointercancel", up);
		return () => {
			element.removeEventListener("pointerdown", down);
			element.removeEventListener("pointermove", move);
			element.removeEventListener("pointerup", up);
			element.removeEventListener("pointercancel", up);
			off();
			shader.remove();
		};
	}, []);
	return (
		<Part wide title="Glass that behaves like a liquid" about="Pick up a drop and throw it. Drops that meet become one, and let go of each other when you pull.">
			<div className="px-2 sm:px-3">
				<canvas ref={canvas} role="img" aria-label="Drops of clear glass over a koi pond" className="block h-[clamp(440px,74svh,760px)] w-full touch-pan-y rounded-3xl bg-cover bg-center" style={{ backgroundImage: `url(${smallPath("koi")})` }} />
			</div>
		</Part>
	);
}
