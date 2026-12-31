import type { ComponentProps } from "react";

/**
 * The mark: an R in three pieces of cut glass. Everything sits on a grid of 4, with strokes of 12
 * and cuts of 4, so its edges land on whole pixels at 16, 32 and 48. `public/favicon.svg` has the
 * same path.
 */
export function Mark(props: Omit<ComponentProps<"svg">, "children">) {
	return (
		<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" {...props}>
			<path d="M12 8h12v48H12zM28 8h12a12 12 0 0 1 0 24H28zM28 36h4a20 20 0 0 1 20 20H40a8 8 0 0 0-8-8h-4z" />
		</svg>
	);
}
