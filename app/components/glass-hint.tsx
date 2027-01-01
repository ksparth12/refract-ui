import { useEffect, useRef } from "react";
import { Toaster, toast } from "refract-ui";
import { useLook } from "~/routes/shell";
import { once, whenSeen } from "./hint";

/** Tells who sees the components for the first time that there are two kinds of glass. Goes into a stage. */
export function GlassHint() {
	const { look, setLook } = useLook();
	const place = useRef<HTMLSpanElement>(null);
	// Who has found Clear already needs no hint.
	const known = look.material === "clear";

	useEffect(() => {
		if (known) return;
		// The page is seen first, then the hint.
		return whenSeen(place.current!, 1200, () => {
			if (!once("refract-glass-hint")) return;
			toast({
				title: "Two kinds of glass",
				description: "Regular is calm, Clear shows more",
				duration: 15000,
				action: {
					label: "Try Clear",
					onClick: () => {
						setLook({ material: "clear" });
						toast({ title: "This is Clear", description: "Change it under Material on any component", duration: 8000 });
					},
				},
			});
		});
	}, [known]);
	// The list of messages is one for the whole site. None may turn up in the example of another page.
	useEffect(() => () => toast.dismiss(), []);

	return (
		<>
			<span ref={place} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20" />
			<Toaster />
		</>
	);
}
