import { useState } from "react";
import { Outlet, useOutletContext } from "react-router";
import { AppShell } from "~/components/app-shell";
import type { SceneId } from "~/scenes";

export interface Look {
	material: "regular" | "clear";
}

/** The background picked for a component, by its id. The others show their own. */
export type Picked = Partial<Record<string, SceneId>>;

export interface LookContext {
	look: Look;
	setLook: (change: Partial<Look>) => void;
	picked: Picked;
	pick: (id: string, scene: SceneId) => void;
}

/** How the previews look. Kept here so it lasts while you move between components. */
export const useLook = () => useOutletContext<LookContext>();

/** The frame of the component pages, and what lasts while you move between them. */
export default function Shell() {
	const [look, set] = useState<Look>({ material: "regular" });
	const [picked, setPicked] = useState<Picked>({});
	const context: LookContext = {
		look,
		setLook: (change) => set((last) => ({ ...last, ...change })),
		picked,
		pick: (id, scene) => setPicked((last) => ({ ...last, [id]: scene })),
	};

	return (
		<AppShell {...context}>
			<Outlet context={context} />
		</AppShell>
	);
}
