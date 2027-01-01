import type { ComponentProps } from "react";

const icon = (d: string) =>
	function Icon(props: ComponentProps<"svg">) {
		return (
			<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
				<path d={d} />
			</svg>
		);
	};

export const MenuIcon = icon("M4 7h16M4 12h16M4 17h16");
export const PlusIcon = icon("M12 5v14M5 12h14");
export const CloseIcon = icon("m6 6 12 12M18 6 6 18");
export const MoonIcon = icon("M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z");
export const SunIcon = icon("M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4");
export const ResetIcon = icon("M4 4.5V10h5.5M4.6 10A8 8 0 1 1 4 14");
export const CopyIcon = icon("M9 9h11v11H9zM15 9V4H4v11h5");
export const CheckIcon = icon("m5 12.5 4.5 4.5L19 7.5");
export const ArrowIcon = icon("M5 12h14M13 6l6 6-6 6");
