import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowIcon } from "~/components/icons";
import { Mark } from "~/components/logo";
import { DOCS } from "~/docs";
import { ALL_PATH, ENTRIES } from "~/previews";
import { COLUMN } from "./part";
import { Swing, startShader, still } from "./shader";

/**
 * The logo as three solid pieces of glass, each ray followed into the piece and out again. Lit the way glass is
 * photographed: on a light page dark cards beside it draw its edges, on a black one strips of light do.
 */
export const FRAGMENT = `
uniform vec3 turn;
uniform vec2 middle;
uniform float unit;
uniform float apart;
uniform float shine;
uniform float again;
uniform sampler2D first;


const float ROUND = .062;
const float DEPTH = .3;
/** Corners seen from the front are as round as the edges. A sharp one would glitter. */
const float TURN = .042;

mat3 pose;

float solid(float flat_, float z) {
	vec2 w = vec2(flat_, abs(z) - DEPTH) + ROUND;
	return min(max(w.x, w.y), 0.) + length(max(w, 0.)) - ROUND;
}
float corner(vec2 p, vec2 b, float r) {
	vec2 q = abs(p) - b + r;
	return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r;
}
// The three pieces, on the logo's grid of 64 at 1 to 24, from its middle.
float stem(vec3 p) {
	p -= vec3(-.12, 0., .1) * apart;
	return solid(corner(p.xy - vec2(-14., 0.) / 24., vec2(6., 24.) / 24., TURN), p.z);
}
float bowl(vec3 p) {
	p -= vec3(.1, .1, -.16) * apart;
	vec2 q = p.xy - vec2(8., 12.) / 24.;
	return solid(corner(q, vec2(12.) / 24., q.x > 0. ? .4999 : TURN), p.z);
}
float leg(vec3 p) {
	p -= vec3(.12, -.1, .22) * apart;
	vec2 q = p.xy - vec2(0., -24.) / 24.;
	float ring = abs((q.x > 0. ? length(q) : q.y) - 14. / 24.) - 6. / 24.;
	vec2 w = vec2(ring, max(-q.x - 4. / 24., -q.y)) + TURN;
	return solid(min(max(w.x, w.y), 0.) + length(max(w, 0.)) - TURN, p.z);
}
float map(vec3 p) { return min(stem(p), min(bowl(p), leg(p))); }
// Inside a piece the others don't matter.
int piece;
float own(vec3 p) { return piece == 0 ? stem(p) : piece == 1 ? bowl(p) : leg(p); }

vec3 normal(vec3 p) {
	vec2 e = vec2(.0018, -.0018);
	return normalize(e.xyy * own(p + e.xyy) + e.yyx * own(p + e.yyx) + e.yxy * own(p + e.yxy) + e.xxx * own(p + e.xxx));
}

float card(vec3 d, vec3 to, vec2 half_, float soft) {
	vec3 side = normalize(cross(vec3(0., 1., 0.), to));
	float ahead = dot(d, to);
	if (ahead <= 0.) return 0.;
	vec2 q = abs(vec2(dot(d, side), dot(d, cross(to, side))) / ahead) - half_;
	return (1. - smoothstep(-soft, soft, q.x)) * (1. - smoothstep(-soft, soft, q.y));
}
// The studio, by direction. Straight through it is the page itself.
float studio(vec3 d) {
	float strips = card(d, normalize(vec3(-1., .25, -.35)), vec2(.42, 1.6), .16)
		+ .75 * card(d, normalize(vec3(1., .1, -.1)), vec2(.26, 1.8), .12)
		+ .5 * card(d, normalize(vec3(.75, -.35, .8)), vec2(.4, .16), .1)
		+ .9 * card(d, normalize(vec3(-.25, 1., .3)), vec2(.7, .24), .1)
		+ .35 * card(d, normalize(vec3(.2, -1., -.3)), vec2(.9, .12), .08);
	return strips;
}
vec3 world(vec3 d) {
	d = pose * d;
	float aside = 1. - abs(d.z);
	if (night > .5) return floorColor + vec3(.3, .305, .32) * smoothstep(.04, .9, aside) * (.55 + .45 * d.y) + vec3(studio(d)) * 1.15;
	vec3 white = mix(floorColor, vec3(.36, .37, .43), smoothstep(.22, .95, aside) * .85);
	white = mix(white, vec3(.05, .05, .09), clamp(card(d, normalize(vec3(-1., -.1, -.42)), vec2(.24, 2.), .1) + card(d, normalize(vec3(1., .0, -.25)), vec2(.16, 2.), .07), 0., 1.));
	white = mix(white, vec3(1.), clamp(card(d, normalize(vec3(-.25, 1., .3)), vec2(.9, .3), .12) + card(d, normalize(vec3(.75, -.35, .8)), vec2(.4, .16), .1), 0., 1.));
	return white;
}

/** What is seen at one point: a color, and whether there is glass at all. */
vec4 look(vec2 p) {
	vec2 at = (p - middle) / unit * vec2(1., -1.);
	vec3 from = vec3(0., 0., 6.5);
	vec3 dir = normalize(vec3(at, 0.) - from);
	vec3 o = from * pose;
	vec3 d = dir * pose;

	// Only what goes through the box around the logo can meet it.
	vec3 room = vec3(.86, 1.03, .33) + vec3(.13, .11, .23) * abs(apart);
	vec3 one = (-room - o) / d, two = (room - o) / d;
	vec3 lo = min(one, two), hi = max(one, two);
	float t = max(lo.x, max(lo.y, lo.z)), end = min(hi.x, min(hi.y, hi.z));
	if (t > end) return vec4(0.);
	float s = 1.;
	for (int i = 0; i < 90; i++) {
		s = map(o + d * t);
		t += s;
		if (s < .0006 || t > end) break;
	}
	// A ray that grazes an edge may run out of steps right beside it.
	if (t > end || s > .002) return vec4(0.);

	vec3 q = o + d * t;
	float a = stem(q), b = bowl(q), c = leg(q);
	piece = a < b && a < c ? 0 : b < c ? 1 : 2;
	vec3 n = normal(q);
	float facing = clamp(dot(-d, n), 0., 1.);
	float mirror = .04 + .96 * pow(1. - facing, 5.);
	vec3 seen = world(reflect(d, n)) * mirror;

	// Through the glass, thrown back inside where it is too flat to leave.
	vec3 r = refract(d, n, 1. / 1.5);
	q -= n * .003;
	vec3 through = vec3(0.);
	float path = 0.;
	bool out_ = false;
	for (int turns = 0; turns < 3; turns++) {
		float u = 0.;
		for (int i = 0; i < 48; i++) {
			float s = -own(q + r * u);
			u += max(s, .0004);
			if (s < .0006) break;
		}
		path += u;
		q += r * u;
		vec3 m = -normal(q);
		vec3 leave = refract(r, m, 1.5);
		if (dot(leave, leave) > 0.) {
			// Glass bends blue a little more than red.
			vec3 less = refract(r, m, 1.488);
			vec3 more = refract(r, m, 1.512);
			through = world(leave);
			if (dot(less, less) > 0.) through.r = world(less).r;
			if (dot(more, more) > 0.) through.b = world(more).b;
			out_ = true;
			break;
		}
		r = reflect(r, m);
		q += m * .003;
	}
	if (!out_) through = world(r);
	through *= exp(-path * mix(vec3(.07, .055, .04), vec3(.05, .035, .02), night));
	seen += through * (1. - mirror);
	seen += night * (.03 + .05 * smoothstep(-1.1, 1.1, at.y - at.x * .4));
	return vec4(clamp(mix(floorColor, seen, shine), 0., 1.), 1.);
}

vec4 drawn(ivec2 at) { return texelFetch(first, clamp(at, ivec2(0), textureSize(first, 0) - 1), 0); }

/**
 * Drawn once, a point for each pixel. Then again, but only where a pixel differs from those around it: there the
 * average of many points makes the edge smooth. The plain faces, most of the picture, cost nothing more.
 */
const ivec2 AROUND[12] = ivec2[12](ivec2(1, 0), ivec2(-1, 0), ivec2(0, 1), ivec2(0, -1), ivec2(1, 1), ivec2(-1, 1), ivec2(1, -1), ivec2(-1, -1), ivec2(2, 0), ivec2(-2, 0), ivec2(0, 2), ivec2(0, -2));
void main() {
	float cx = cos(turn.x), sx = sin(turn.x), cy = cos(turn.y), sy = sin(turn.y), cz = cos(turn.z), sz = sin(turn.z);
	pose = mat3(cy, 0., -sy, 0., 1., 0., sy, 0., cy) * mat3(1., 0., 0., 0., cx, sx, 0., -sx, cx) * mat3(cz, sz, 0., -sz, cz, 0., 0., 0., 1.);
	// Most of the canvas is empty.
	vec2 aside = (spot() - middle) / unit;
	if (dot(aside, aside) > 2.3 + abs(apart)) {
		color = vec4(0.);
		return;
	}
	if (again < .5) {
		color = look(spot());
		return;
	}
	ivec2 here = ivec2(gl_FragCoord.xy);
	color = drawn(here);
	vec4 low = color, high = color;
	// Two pixels far, as a glint finer than a pixel shows only here and there.
	for (int i = 0; i < 12; i++) {
		vec4 beside = drawn(here + AROUND[i]);
		low = min(low, beside);
		high = max(high, beside);
	}
	vec4 far = high - low;
	float edge = max(max(far.r, far.g), max(far.b, far.a));
	if (edge < .09) return;
	// The stronger the edge, the more points, spread so that no two share a row or a column. The one that is there
	// counts too. Light adds up as light, not as the numbers on a screen.
	int points = edge > .35 ? 4 : 2;
	vec3 sum = mix(floorColor, color.rgb, color.a);
	sum *= sum;
	for (int i = 0; i < points; i++) {
		vec2 off = vec2((float(i) + .5) / float(points), fract(float(i) * .6180340 + .31)) - .5;
		vec4 point = look(spot() + off * 1.2 / dpr);
		vec3 c = mix(floorColor, point.rgb, point.a);
		sum += c * c;
	}
	color = vec4(sqrt(sum / float(points + 1)), 1.);
}`;

export default function Cut() {
	const canvas = useRef<HTMLCanvasElement>(null);
	// Without WebGL the logo stands there as it is.
	const [flat, setFlat] = useState(false);

	useEffect(() => {
		const element = canvas.current!;
		const calm = still();
		const yaw = new Swing(0.42, 5, 1);
		const pitch = new Swing(0.2, 5, 1);
		const apart = new Swing(calm ? 0 : 2.6, 4.5, 0.85);
		const shine = new Swing(calm ? 1 : 0, 3.2, 1);
		apart.target = 0;
		shine.target = 1;
		let time = 0;
		// What a hand has added to the turn, and how fast it still goes.
		let spun = 0;
		let spin = 0;
		let held: number | null = null;

		const shader = startShader(
			element,
			FRAGMENT,
			({ dt, w, h, set }) => {
				if (!calm) time += dt;
				if (held === null) {
					spun += spin * dt;
					spin *= Math.exp(-dt * 2.2);
					// It comes back to where it can be read, by the shorter way.
					const home = Math.round(spun / (Math.PI * 2)) * Math.PI * 2;
					if (Math.abs(spin) < 1.2) spun += (home - spun) * (1 - Math.exp(-dt * 1.8));
				}
				const moving = [yaw, pitch, apart, shine].map((one) => one.step(dt)).some(Boolean);
				const wide = w >= 1024;
				const unit = wide ? Math.min(h * 0.36, w * 0.21) : Math.min(h * 0.37, w * 0.33);
				set("unit", unit);
				set("middle", wide ? [w * 0.7, h * 0.47] : [w * 0.5, h * 0.5]);
				set("turn", [pitch.value + Math.sin(time * 0.43) * 0.05, yaw.value + spun + Math.sin(time * 0.31) * 0.12, 0]);
				set("apart", apart.value);
				set("shine", shine.value);
				if (moving || Math.abs(spin) > 0.01 || held !== null || Math.abs(spun % (Math.PI * 2)) > 0.01) return true;
				return calm ? false : "slowly";
			},
			{ twice: true, fine: 1.5, sharpness: 1.75 },
		);
		if (!shader) return setFlat(true);

		const move = (event: PointerEvent) => {
			if (held !== null) {
				const by = (event.clientX - held) * 0.008;
				held = event.clientX;
				spun += by;
				spin = by * 60;
			} else if (event.pointerType === "mouse" && !calm) {
				yaw.target = 0.42 + (event.clientX / innerWidth - 0.5) * 0.5;
				pitch.target = 0.2 + (event.clientY / innerHeight - 0.5) * 0.45;
			}
			shader.wake();
		};
		const down = (event: PointerEvent) => {
			if (event.button) return;
			held = event.clientX;
			spin = 0;
			apart.target = 1;
			if (calm) apart.jump(1);
			element.setPointerCapture(event.pointerId);
			shader.wake();
		};
		const up = () => {
			held = null;
			apart.target = 0;
			if (calm) {
				apart.jump(0);
				spin = 0;
			}
			shader.wake();
		};
		addEventListener("pointermove", move);
		element.addEventListener("pointerdown", down);
		element.addEventListener("pointerup", up);
		element.addEventListener("pointercancel", up);
		return () => {
			shader.remove();
			removeEventListener("pointermove", move);
			element.removeEventListener("pointerdown", down);
			element.removeEventListener("pointerup", up);
			element.removeEventListener("pointercancel", up);
		};
	}, []);

	return (
		<section className="relative flex min-h-[calc(100svh-72px)] flex-col lg:block">
			<div className="relative min-h-[320px] flex-1 lg:absolute lg:inset-0">
				<canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing" />
				{flat && <Mark className="absolute top-1/2 left-1/2 h-3/5 -translate-1/2 lg:left-[70%]" />}
			</div>
			<div className={`${COLUMN} pointer-events-none relative flex flex-col gap-8 pb-8 sm:pb-10 lg:min-h-[calc(100svh-72px)] lg:justify-between lg:pt-[7svh]`}>
				<h1 className="max-w-[7.2em] px-1 text-[clamp(42px,6.2vw,96px)]/[0.96] font-semibold tracking-[-0.045em] text-balance">Liquid Glass UI components for React</h1>
				<div className="pointer-events-auto grid w-max max-w-full gap-6 px-1">
					<p className="max-w-[400px] text-[16px]/6 text-pretty text-soft sm:text-[17px]/[1.55]">
						Interfaces, cut from glass. A free library of {ENTRIES.length} components that bend what is behind them, follow your finger, and drop into the project you already have.
					</p>
					<div className="flex flex-wrap items-center gap-2.5">
						<Link prefetch="intent" to={ALL_PATH} className="group focus-ring glide flex h-12 items-center gap-2 rounded-2xl bg-ink px-5 text-[15px] font-medium text-floor transition-[scale,opacity] hover:opacity-90 active:scale-[0.98]">
							Browse components
							<ArrowIcon className="glide transition-[translate] group-hover:translate-x-0.5 motion-reduce:transition-none" />
						</Link>
						<Link prefetch="intent" to={DOCS.installation.path} className="focus-ring raised glide flex h-12 items-center rounded-2xl px-5 text-[15px] font-medium transition-[scale] active:scale-[0.98]">
							Install
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
