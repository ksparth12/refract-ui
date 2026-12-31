import { loadScene, scenePath, type SceneId } from "~/scenes";

/** Gives a photo to `use` once `area` is about a screen away. Returns how to call it off. */
export function photoFor(area: Element, scene: SceneId, use: (image: HTMLImageElement) => void) {
	let here = true;
	const near = new IntersectionObserver(([entry]) => {
		if (!entry!.isIntersecting) return;
		near.disconnect();
		const image = new Image();
		loadScene(scene).then(() => {
			image.src = scenePath(scene);
			return image.decode();
		}).then(() => here && use(image), () => {});
	}, { rootMargin: "100% 0px" });
	near.observe(area);
	return () => {
		here = false;
		near.disconnect();
	};
}
