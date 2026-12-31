import { useEffect, useState, type RefObject } from "react";
import { preload } from "react-dom";

/** What the previews can show behind the glass. */
export const SCENES = {
	boats: "Boats at dusk",
	stairs: "Pink stairs",
	koi: "Koi pond",
	ridges: "Blue ridges",
	blacksand: "Black sand",
	wave: "Wave",
	facade: "Glass tower",
	coast: "Coast road",
	leaves: "Dark leaves",
	maple: "Red maple",
};

export type SceneId = keyof typeof SCENES;

export const SCENE_IDS = Object.keys(SCENES) as SceneId[];

export const scenePath = (scene: string) => `/scenes/${scene}.avif`;

export const smallPath = (scene: SceneId) => `/scenes/small/${scene}.webp`;

const loading = new Map<SceneId, Promise<void>>();
const loaded = new Set<SceneId>();

/** Loads a scene before it is needed. */
export function loadScene(scene: SceneId) {
	let load = loading.get(scene);
	if (!load) {
		const image = new Image();
		image.src = scenePath(scene);
		load = image.decode().then(
			() => void loaded.add(scene),
			// Another try the next time it is wanted.
			() => void loading.delete(scene),
		);
		loading.set(scene, load);
	}
	return load;
}

/** Once the first screen is complete, so that nothing further down competes with it. */
const pageLoaded = () =>
	new Promise<unknown>((done) => (document.readyState === "complete" ? done(0) : addEventListener("load", done, { once: true })));

/**
 * What a `GlassProvider` needs to show a scene. Until the photo has loaded its small copy stands in, so the right
 * picture is there at once and only gets sharper.
 *
 * With `first`, for the first screen, the photo comes with the page, ahead of everything else. Any other waits until
 * that is done, or until the reader is about a screen away from `area`.
 */
export function useScene(scene: SceneId, first: boolean, area?: RefObject<Element | null>) {
	const [start] = useState(() => (first || loaded.has(scene) ? scene : undefined));
	const [near, setNear] = useState(!area);
	const [, redraw] = useState(0);
	if (first && scene === start) preload(scenePath(scene), { as: "image", type: "image/avif", fetchPriority: "high" });
	useEffect(() => {
		if (near || !area) return;
		// The docs scroll inside the page, which only the second margin reaches.
		const margins = { rootMargin: "100% 0px", scrollMargin: "100% 0px" };
		const watch = new IntersectionObserver(([entry]) => entry!.isIntersecting && setNear(true), margins);
		watch.observe(area.current!);
		let here = true;
		pageLoaded().then(() => here && setNear(true));
		return () => {
			here = false;
			watch.disconnect();
		};
	}, [near, area]);
	useEffect(() => {
		if (!near || loaded.has(scene)) return;
		let wanted = true;
		loadScene(scene).then(() => wanted && redraw((n) => n + 1));
		return () => void (wanted = false);
	}, [near, scene]);
	return {
		backdrop: scene === start || (near && loaded.has(scene)) ? scenePath(scene) : smallPath(scene),
		style: { background: `url(${smallPath(scene)}) center / cover` },
	};
}
