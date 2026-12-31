import { useEffect, useRef } from "react";
import { loadScene, scenePath, type SceneId } from "~/scenes";
import { Swing, startShader, still, type Shader } from "./shader";

/** What is seen through the water. Without one it is as plain as the page, with the colors turned around. */
const BELOW: SceneId | null = "wave";

/** How many points the surface has. */
const POINTS = 96;

/** The name standing in liquid. Above the surface it is ink on the page, below the two change places and bend. */
const FRAGMENT = `
uniform sampler2D words;
uniform float level[${POINTS}];
uniform float time;
uniform sampler2D photo;
uniform float shown;

float node(int i) { return level[clamp(i, 0, ${POINTS - 1})]; }
float surface(float x) {
	float at = x / size.x * ${POINTS - 1}.;
	int i = int(floor(at));
	float f = fract(at);
	float a = node(i - 1), b = node(i), c = node(i + 1), d = node(i + 2);
	return b + .5 * f * (c - a + f * (2. * a - 5. * b + 4. * c - d + f * (3. * (b - c) + d - a)));
}
float read(vec2 p) { return texture(words, p / size).a; }
void main() {
	vec2 p = spot();
	float y = surface(p.x);
	float slope = (surface(p.x + 3.) - surface(p.x - 3.)) / 6.;
	float under = (p.y - y) / sqrt(1. + slope * slope);
	vec3 air = mix(floorColor, inkColor, read(p));
	// Things under water seem nearer to the surface, and lean with it.
	vec2 q = vec2(p.x - slope * 46. * exp(-under / 120.) + sin(under * .045 - time * 1.3) * 2.2 * smoothstep(0., 60., under), y + under * .84);
	// Where it climbs up at its edge, the surface is a lens.
	float lip = exp(-under / 7.);
	q.y += lip * 20.;
	float word = read(q);
	vec3 water = mix(inkColor, floorColor, word);
	water = mix(water, mix(inkColor, floorColor, .34), lip * .55);
	if (shown > 0.) {
		// The photo covers the canvas, and leans with the surface too.
		vec2 r = vec2(p.x - slope * 90. * exp(-under / 160.) + sin(under * .03 + time) * 3., p.y + lip * 26.) - size * .5;
		vec3 seen = texture(photo, r / (max(size.x / 1.5, size.y) * vec2(1.5, 1.)) + .5).rgb;
		seen *= mix(1., .72, smoothstep(0., size.y * .7, under));
		seen = mix(seen, vec3(.98, .99, 1.), word * .96);
		seen += lip * .22 + .1 * exp(-abs(under - 9.) / 2.5) * (.4 + 8. * abs(slope));
		water = mix(water, seen, shown);
	}
	float wet = clamp(under * dpr + .5, 0., 1.);
	color = vec4(mix(air, water, wet), 1.);
}`;

/** The name on one line across a sheet, as a picture for a shader. Returns where its letters end, from the top. */
function printName(sheet: HTMLCanvasElement, w: number, color: string, { margin, top }: { margin: number; top: number }) {
	const ink = sheet.getContext("2d")!;
	const scale = sheet.width / w;
	ink.setTransform(scale, 0, 0, scale, 0, 0);
	const font = (size: number) => {
		ink.font = `700 ${size}px ${getComputedStyle(document.body).fontFamily}`;
		ink.letterSpacing = `${-0.05 * size}px`;
	};
	font(100);
	const text = "Refract UI";
	const unit = ink.measureText(text);
	const size = (100 * (w - margin * 2)) / (unit.actualBoundingBoxRight + unit.actualBoundingBoxLeft);
	font(size);
	const real = ink.measureText(text);
	ink.fillStyle = color;
	const base = top + real.actualBoundingBoxAscent;
	ink.fillText(text, margin + real.actualBoundingBoxLeft, base);
	return base;
}

export function Waterline() {
	const canvas = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const element = canvas.current!;
		const calm = still();
		const height = new Float32Array(POINTS);
		const speed = new Float32Array(POINTS);
		const line = new Array<number>(POINTS).fill(0);
		// How much of the way up it has come.
		const filled = new Swing(calm ? 1 : 0, 2.4, 0.75);
		const shown = new Swing(0, 4, 1);
		let alive = true;
		let time = 0;
		let last: { x: number; y: number; at: number } | null = null;
		let rest = 0;
		let seen = calm;

		const shader: Shader | null = startShader(
			element,
			FRAGMENT,
			({ dt, w, h, set }) => {
				if (!calm) time += dt;
				filled.step(dt);
				for (let left = dt; left > 0; left -= 1 / 120) {
					for (let i = 0; i < POINTS; i++) {
						const before = height[Math.max(0, i - 1)]!;
						const after = height[Math.min(POINTS - 1, i + 1)]!;
						speed[i]! += ((before + after - 2 * height[i]!) * 1500 - height[i]! * 9 - speed[i]! * 1.1) / 120;
					}
					for (let i = 0; i < POINTS; i++) height[i]! += speed[i]! / 120;
				}
				const base = h + 30 + (rest - h - 30) * filled.value;
				for (let i = 0; i < POINTS; i++) {
					const x = (i / (POINTS - 1)) * w;
					line[i] = base + height[i]! + (calm ? 0 : Math.sin(x * 0.0061 + time * 0.9) * 5 + Math.sin(x * 0.0137 - time * 1.35) * 2.5);
				}
				set("level", line);
				set("time", time);
				const clearing = shown.step(dt);
				set("shown", shown.value);
				return !calm || clearing;
			},
			{
				resized() {
					const { clientWidth: w, clientHeight: h } = element;
					if (!w) return;
					const scale = Math.min(devicePixelRatio, 2);
					const sheet = document.createElement("canvas");
					sheet.width = Math.round(w * scale);
					sheet.height = Math.round(h * scale);
					const top = w * 0.035;
					const base = printName(sheet, w, "#000", { margin: Math.max(16, w * 0.022), top });
					rest = top + (base - top) * 0.52;
					shader?.picture(sheet);
				},
			},
		);
		if (!shader) return;
		// It pours in the first time somebody gets here.
		const watch = new IntersectionObserver(([entry]) => {
			if (!entry!.isIntersecting || seen) return;
			seen = true;
			filled.target = 1;
			shader.wake();
		}, { threshold: 0.45 });
		watch.observe(element);
		// The photo comes when the end of the page is about a screen away.
		const near = new IntersectionObserver(([entry]) => {
			if (!entry!.isIntersecting || !BELOW) return;
			near.disconnect();
			const image = new Image();
			loadScene(BELOW).then(() => {
				image.src = scenePath(BELOW);
				return image.decode();
			}).then(() => {
				if (!alive) return;
				shader.picture(image, "photo");
				shown.target = 1;
				if (calm) shown.jump(1);
			}, () => {});
		}, { rootMargin: "100% 0px", scrollMargin: "100% 0px" });
		near.observe(element);

		const push = (x: number, by: number, wide: number) => {
			const at = (x / element.clientWidth) * (POINTS - 1);
			for (let i = 0; i < POINTS; i++) speed[i]! += by * Math.exp(-(((i - at) / wide) ** 2));
			shader.wake();
		};
		const move = (event: PointerEvent) => {
			const box = element.getBoundingClientRect();
			const now = { x: event.clientX - box.left, y: event.clientY - box.top, at: event.timeStamp };
			if (last && !calm) {
				const by = Math.hypot(now.x - last.x, now.y - last.y);
				const near = Math.exp(-(((now.y - rest) / 130) ** 2));
				push(now.x, Math.max(-150, Math.min(150, (now.y - last.y) * 7 + by * 2.2)) * near, 3);
			}
			last = now;
		};
		const down = (event: PointerEvent) => {
			if (!calm) push(event.clientX - element.getBoundingClientRect().left, 620, 3.4);
		};
		const leave = () => (last = null);
		element.addEventListener("pointermove", move);
		element.addEventListener("pointerdown", down);
		element.addEventListener("pointerleave", leave);
		return () => {
			alive = false;
			watch.disconnect();
			near.disconnect();
			shader.remove();
			element.removeEventListener("pointermove", move);
			element.removeEventListener("pointerdown", down);
			element.removeEventListener("pointerleave", leave);
		};
	}, []);
	return <canvas ref={canvas} role="img" aria-label="Refract UI" className="mt-8 block h-[clamp(210px,36vw,720px)] w-full touch-pan-y" />;
}
