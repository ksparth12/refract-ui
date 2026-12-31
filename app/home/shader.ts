/** One picture drawn by the graphics card over the whole of a canvas. */

export type Uniform = number | readonly number[];

export interface Frame {
	/** Seconds since the last one, never more than a twentieth. */
	dt: number;
	/** The size of the canvas in CSS pixels. */
	w: number;
	h: number;
	set: (name: string, value: Uniform) => void;
}

export interface Shader {
	/** Draws again, and goes on for as long as `step` asks to. */
	wake: () => void;
	/** Puts a picture into a sampler of the shader, `words` unless it is named. */
	picture: (source: TexImageSource, name?: string) => void;
	remove: () => void;
}

const VERTEX = `#version 300 es
void main() {
	gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.);
}`;

/** What every fragment shader here starts with. `spot()` is the pixel's place in CSS pixels, from the top left. */
const HEAD = `#version 300 es
precision highp float;
uniform vec2 size;
uniform float dpr;
uniform vec3 floorColor;
uniform vec3 inkColor;
uniform float night;
out vec4 color;
vec2 spot() { return vec2(gl_FragCoord.x, size.y * dpr - gl_FragCoord.y) / dpr; }
`;

export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

let pen: CanvasRenderingContext2D | null = null;
/** A color of the page. The build may write it shorter, #000 for #000000, and a canvas gives back all six digits. */
function rgb(name: string): [number, number, number] {
	pen ??= document.createElement("canvas").getContext("2d")!;
	pen.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
	const hex = String(pen.fillStyle).slice(1);
	return [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255) as [number, number, number];
}

/**
 * Starts a shader, or returns null where there is no WebGL 2. When `step` returns "slowly", every other frame will do. It rests while the canvas is out of sight, takes its
 * colors from the page, and draws fewer pixels on a machine that can't keep up.
 */
export function startShader(canvas: HTMLCanvasElement, fragment: string, step: (frame: Frame) => boolean | "slowly", { sharpness = 2, fine = 1, twice = false, resized }: { sharpness?: number; /** At least this many pixels to one of CSS, to smooth what has hard edges. */ fine?: number; /** Draws once into `first`, then to the screen with `again` 1, where the shader can look at what it drew. */ twice?: boolean; resized?: () => void } = {}): Shader | null {
	const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "high-performance" });
	if (!gl) return null;
	const program = gl.createProgram();
	for (const [kind, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, HEAD + fragment]] as const) {
		const shader = gl.createShader(kind)!;
		gl.shaderSource(shader, text);
		gl.compileShader(shader);
		if (import.meta.env.DEV && !gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader));
		gl.attachShader(program, shader);
	}
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
	gl.useProgram(program);

	const places = new Map<string, WebGLUniformLocation | null>();
	const set = (name: string, value: Uniform) => {
		if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name));
		const place = places.get(name)!;
		if (typeof value === "number") gl.uniform1f(place, value);
		else if (value.length === 2) gl.uniform2fv(place, value);
		else if (value.length === 3) gl.uniform3fv(place, value);
		else if (value.length === 4) gl.uniform4fv(place, value);
		else gl.uniform1fv(place, value);
	};

	let [w, h, dpr] = [0, 0, 1];
	let limit = sharpness;
	let request = 0;
	let last = 0;
	let seen = true;
	let slow = 0;
	let late = 0;
	// How it went before it last drew fewer pixels.
	let before: { pace: number; limit: number } | null = null;
	let settled = false;
	// A sharp screen shows it when there are too few.
	const least = devicePixelRatio >= 2 ? 1.2 : 0.8;
	let skipped = false;

	const colors = () => {
		set("floorColor", rgb("--floor"));
		set("inkColor", rgb("--ink"));
		set("night", document.documentElement.classList.contains("dark") ? 1 : 0);
	};
	const first = twice ? gl.createTexture() : null;
	const frame = twice ? gl.createFramebuffer() : null;
	const FIRST = 7;
	if (first) {
		gl.activeTexture(gl.TEXTURE0 + FIRST);
		gl.bindTexture(gl.TEXTURE_2D, first);
		for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, key, value);
		gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
		gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, first, 0);
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		gl.uniform1i(gl.getUniformLocation(program, "first"), FIRST);
	}
	const fit = () => {
		dpr = Math.min(Math.max(devicePixelRatio, fine), limit);
		canvas.width = Math.max(1, Math.round(w * dpr));
		canvas.height = Math.max(1, Math.round(h * dpr));
		gl.viewport(0, 0, canvas.width, canvas.height);
		set("size", [w, h]);
		set("dpr", dpr);
		if (!first) return;
		gl.activeTexture(gl.TEXTURE0 + FIRST);
		gl.bindTexture(gl.TEXTURE_2D, first);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
	};
	const draw = (now: number) => {
		request = 0;
		if (!w || !h) return;
		const gap = last ? (now - last) / 1000 : 1 / 60;
		// Ten late frames in a row are no accident.
		const isLate = last && !skipped && gap > 0.024 && gap < 0.2;
		slow = isLate ? slow + 1 : 0;
		late = isLate ? late + gap : 0;
		if (slow > 10 && !settled) {
			const pace = late / slow;
			if (before && pace > before.pace * 0.85) {
				// Fewer pixels didn't help. A phone that saves power shows 30 frames a second whatever is drawn.
				limit = before.limit;
				settled = true;
				fit();
			} else if (dpr > least) {
				before = { pace, limit };
				limit = Math.max(least, dpr * 0.75);
				fit();
			}
			slow = late = 0;
		}
		last = now;
		const more = step({ dt: Math.min(gap, 0.05), w, h, set });
		if (first) {
			// It can't be read while it is drawn to.
			gl.activeTexture(gl.TEXTURE0 + FIRST);
			gl.bindTexture(gl.TEXTURE_2D, null);
			gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
			set("again", 0);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			gl.bindTexture(gl.TEXTURE_2D, first);
			set("again", 1);
		}
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		skipped = more === "slowly";
		if (more && seen) request = requestAnimationFrame(skipped ? () => (request = requestAnimationFrame(draw)) : draw);
		else last = 0;
	};
	const wake = () => {
		if (!request && seen) request = requestAnimationFrame(draw);
	};

	const sizes = new ResizeObserver(() => {
		w = canvas.clientWidth;
		h = canvas.clientHeight;
		fit();
		resized?.();
		// At once: a canvas is empty after its size changes.
		cancelAnimationFrame(request);
		draw(performance.now());
	});
	sizes.observe(canvas);
	const sight = new IntersectionObserver(([entry]) => {
		seen = entry!.isIntersecting;
		wake();
	});
	sight.observe(canvas);
	const theme = new MutationObserver(() => {
		colors();
		wake();
	});
	theme.observe(document.documentElement, { attributeFilter: ["class"] });
	colors();

	const textures = new Map<string, WebGLTexture>();
	return {
		wake,
		picture(source, name = "words") {
			const known = textures.get(name);
			if (known) {
				gl.activeTexture(gl.TEXTURE0 + [...textures.keys()].indexOf(name));
			} else {
				const texture = gl.createTexture();
				gl.activeTexture(gl.TEXTURE0 + textures.size);
				gl.uniform1i(gl.getUniformLocation(program, name), textures.size);
				textures.set(name, texture);
				gl.bindTexture(gl.TEXTURE_2D, texture);
				for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, key, value);
			}
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
			wake();
		},
		remove() {
			cancelAnimationFrame(request);
			seen = false;
			sizes.disconnect();
			sight.disconnect();
			theme.disconnect();
			gl.deleteProgram(program);
			gl.deleteTexture(first);
			gl.deleteFramebuffer(frame);
			for (const texture of textures.values()) gl.deleteTexture(texture);
		},
	};
}

/** A number that swings to its target. `pace` is how quickly, `calm` 1 stops it from going past. */
export class Swing {
	target: number;
	speed = 0;
	constructor(public value: number, public pace = 14, public calm = 0.8) {
		this.target = value;
	}
	jump(value: number) {
		this.value = this.target = value;
		this.speed = 0;
	}
	/** Whether it is still on its way. */
	step(dt: number) {
		for (let left = dt; left > 0; left -= 1 / 240) {
			const t = Math.min(left, 1 / 240);
			this.speed += ((this.target - this.value) * this.pace ** 2 - 2 * this.calm * this.pace * this.speed) * t;
			this.value += this.speed * t;
		}
		if (Math.abs(this.target - this.value) < 1e-3 && Math.abs(this.speed) < 1e-2) {
			this.jump(this.target);
			return false;
		}
		return true;
	}
}
