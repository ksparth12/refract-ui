import { useEffect, useRef, useState } from "react";
import { GlassProvider, Slider } from "refract-ui";
import { COLUMN, Heading } from "./part";
import { Swing, startShader, still, type Shader } from "./shader";
import { photoFor } from "./photo";

const LAYERS = [
	["Words", "Always sharp, and always easy to read."],
	["Light", "A bright edge, where the light comes from."],
	["Frost", "Calms the photo down behind the words."],
	["Bend", "The rim pulls in what lies around it."],
	["Your page", "A photo, a video, anything."],
] as const;

/** One button on a photo. Pulled apart, its layers float above each other, seen from the side. */
const FRAGMENT = `
uniform sampler2D photo;
uniform sampler2D soft;
uniform sampler2D words;
uniform float shown;
uniform float open;
uniform vec4 place;

float box(vec2 p, vec2 b, float r) {
	vec2 q = abs(p) - b + r;
	return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r;
}
const vec2 PILL = vec2(250., 82.);
const vec2 PAGE = vec2(400., 230.);
vec2 spotIn(vec2 q) { return q / (PAGE.x * 2. * vec2(1., 1. / 1.5)) + .5; }
float cover(float d, float px) { return clamp(.5 - d / px, 0., 1.); }
void over(inout vec4 under, vec3 c, float a) { under = vec4(c * a + under.rgb * (1. - a), a + under.a * (1. - a)); }

void main() {
	float px = 1. / (dpr * place.z);
	vec2 p = (spot() - place.xy) / place.z;
	// Turned around, then leaned back. Closed it lies flat.
	float turn = -.62 * open;
	float lean = mix(1., .52, open);
	mat2 back = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
	vec4 c = vec4(0.);
	for (int i = 0; i < 5; i++) {
		// The page lies further down, so the rim that bends it can be seen on its own.
		vec2 q = p + vec2(0., ((float(i) - 2.) * place.w - (i == 0 ? 96. : 0.)) * open);
		q.y /= lean;
		q = back * q;
		float d = box(q, PILL, PILL.y);
		float line = exp(-abs(d + 1.) / (1.1 * max(px, .8)));
		float inside = cover(d, px * 1.4);
		if (i == 0) {
			float page = box(q, PAGE, 34.);
			vec3 seen = texture(photo, spotIn(q)).rgb;
			seen *= 1. - .3 * exp(-max(box(q - vec2(0., 12.), PILL, PILL.y), 0.) / 22.) * (1. - open * .4);
			seen *= 1. - .25 * open;
			over(c, seen, cover(page, px * 1.4));
		} else if (i == 1) {
			vec2 e = vec2(.5, 0.);
			vec2 n = normalize(vec2(box(q + e, PILL, PILL.y) - box(q - e, PILL, PILL.y), box(q + e.yx, PILL, PILL.y) - box(q - e.yx, PILL, PILL.y)) + 1e-5);
			float t = 1. - clamp(-d / 44., 0., 1.);
			over(c, texture(photo, spotIn(q - n * 80. * t * t * t)).rgb * 1.06, inside);
		} else if (i == 2) {
			float a = mix(.72 * smoothstep(4., 40., -d), .82, open);
			over(c, texture(soft, spotIn(q)).rgb * .86 + .06, a * inside);
		} else if (i == 3) {
			float side = dot(normalize(q / PILL + 1e-4), normalize(vec2(-.5, -.86)));
			float bright = .22 + .78 * side * side;
			// On a light page a floating white edge needs some body.
			vec3 lit = mix(vec3(1.), inkColor, open * (1. - night) * .8);
			float glow = exp(d / 16.) * side * side;
			over(c, lit, inside * (.05 + open * (.5 * glow - .02)));
			over(c, lit, min(line * bright * (1. + open), 1.) * inside);
		} else {
			float word = texture(words, q / (PILL * 2.) + .5).a * inside;
			over(c, mix(vec3(1.), inkColor, open), word);
			over(c, inkColor, line * .3 * open * inside);
		}
	}
	color = c * shown;
}`;

/** White words the size of the button. */
function drawWords() {
	const canvas = document.createElement("canvas");
	[canvas.width, canvas.height] = [1500, 492];
	const pen = canvas.getContext("2d")!;
	pen.font = `600 162px ${getComputedStyle(document.body).fontFamily}`;
	pen.textAlign = "center";
	pen.textBaseline = "middle";
	pen.fillStyle = "#fff";
	pen.fillText("Get started", 750, 254);
	return canvas;
}

/** The photo with everything small gone. */
function soften(image: HTMLImageElement) {
	let from: CanvasImageSource = image;
	for (const width of [300, 96, 30]) {
		const canvas = document.createElement("canvas");
		[canvas.width, canvas.height] = [width, Math.round(width / 1.5)];
		const pen = canvas.getContext("2d")!;
		pen.imageSmoothingQuality = "high";
		pen.drawImage(from, 0, 0, canvas.width, canvas.height);
		from = canvas;
	}
	const smooth = document.createElement("canvas");
	[smooth.width, smooth.height] = [480, 320];
	const pen = smooth.getContext("2d")!;
	pen.imageSmoothingQuality = "high";
	pen.drawImage(from, 0, 0, 480, 320);
	return smooth;
}

export default function Apart() {
	const canvas = useRef<HTMLCanvasElement>(null);
	const names = useRef<HTMLOListElement>(null);
	const act = useRef<((open: number) => void) | null>(null);
	const [open, setOpen] = useState(0);
	const change = (next: number) => {
		setOpen(next);
		act.current?.(next / 100);
	};

	useEffect(() => {
		const element = canvas.current!;
		const calm = still();
		const apart = new Swing(0, 7, 0.86);
		let shown = 0;
		let touched = false;
		let shader: Shader | null = null;
		shader = startShader(element, FRAGMENT, ({ dt, w, h, set }) => {
			const more = apart.step(dt);
			const wide = w >= 900;
			const scale = Math.min(w / (wide ? 1240 : 920), h / 980, 1.1);
			const gap = 118;
			set("open", apart.value);
			set("shown", shown);
			set("place", [wide ? w * (0.5 - 0.14 * apart.value) : w / 2, h * (0.5 - 0.06 * apart.value), scale, gap]);
			// Each name keeps to the height of its layer.
			const list = names.current!;
			list.style.opacity = String(Math.min(1, Math.max(0, apart.value * 2.2 - 1.1)));
			[...list.children].forEach((name, i) => ((name as HTMLElement).style.top = wide ? `${h * (0.5 - 0.06 * apart.value) + ((i - 2) * gap + (i === 4 ? 96 : 0)) * scale * apart.value}px` : ""));
			return more;
		}, { fine: 1.5 });
		if (!shader) return;
		act.current = (next) => {
			touched = true;
			apart.target = next;
			if (calm) apart.jump(next);
			shader.wake();
		};
		let here = true;
		document.fonts.ready.then(() => here && shader.picture(drawWords(), "words"));
		const off = photoFor(element, "stairs", (image) => {
			shown = 1;
			shader.picture(image, "photo");
			shader.picture(soften(image), "soft");
		});
		// It comes apart by itself the first time it is in full view.
		let wait = 0;
		const watch = new IntersectionObserver(([entry]) => {
			if (!entry!.isIntersecting) return;
			watch.disconnect();
			wait = window.setTimeout(() => {
				if (touched) return;
				setOpen(100);
				act.current!(1);
			}, 700);
		}, { threshold: 0.55 });
		watch.observe(element);
		return () => {
			here = false;
			clearTimeout(wait);
			watch.disconnect();
			off();
			shader.remove();
		};
	}, []);

	return (
		<section className="pt-24 sm:pt-32">
			<div className={COLUMN}>
				<Heading title="A Liquid Glass button, layer by layer" about="Pull it apart to see what the glass is made of. Every component here is built this way." />
				<div className="relative">
					<canvas ref={canvas} role="img" aria-label="A glass button, taken apart into its layers" className="block h-[clamp(400px,100vw,720px)] w-full" />
					<ol ref={names} className="grid gap-4 pt-6 opacity-0 min-[948px]:absolute min-[948px]:inset-y-0 min-[948px]:right-0 min-[948px]:block min-[948px]:w-[290px] min-[948px]:pt-0">
						{LAYERS.map(([name, about]) => (
							<li key={name} className="px-1 min-[948px]:absolute min-[948px]:inset-x-0 min-[948px]:-translate-y-1/2">
								<h3 className="text-[17px]/6 font-semibold">{name}</h3>
								<p className="text-[15px]/6 text-muted">{about}</p>
							</li>
						))}
					</ol>
				</div>
				<GlassProvider className="mx-auto max-w-[420px] pt-8">
					<Slider aria-label="How far apart the layers are" value={open} onValueChange={change} formatValue={(value) => `${value} percent`} />
				</GlassProvider>
			</div>
		</section>
	);
}
