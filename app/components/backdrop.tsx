import { SCENES, SCENE_IDS, loadScene, smallPath, type SceneId } from "~/scenes";

/** Every background, small. */
export function BackdropChoice({ scene, setScene }: { scene: SceneId; setScene: (scene: SceneId) => void }) {
	return (
		<div role="group" aria-label="Background" className="grid grid-cols-5 gap-1.5">
			{SCENE_IDS.map((id) => (
				<button
					key={id}
					type="button"
					aria-label={SCENES[id]}
					aria-pressed={id === scene}
					title={SCENES[id]}
					onPointerEnter={() => loadScene(id)}
					onFocus={() => loadScene(id)}
					onClick={() => setScene(id)}
					className="focus-ring glide aspect-4/3 min-w-8 overflow-hidden rounded-[10px] ring-offset-2 ring-offset-floor transition-[box-shadow,scale] active:scale-95 aria-pressed:ring-2 aria-pressed:ring-ink"
				>
					<img src={smallPath(id)} alt="" fetchPriority="low" className="size-full object-cover" />
				</button>
			))}
		</div>
	);
}
