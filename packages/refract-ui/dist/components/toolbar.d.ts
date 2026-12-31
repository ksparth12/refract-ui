import { type ComponentProps, type ReactNode, type RefObject } from "react";
import type { Material } from "../core/look.js";
export interface ToolbarProps extends ComponentProps<"div"> {
    label: string;
}
/** One stop for Tab. Arrows go from control to control. */
export declare function Toolbar({ label, className, ref, onKeyDown, onFocus, children, ...rest }: ToolbarProps): import("react").JSX.Element;
export interface ToolbarGroupProps extends ComponentProps<"div"> {
    label?: string;
    material?: Material;
}
/** One piece of glass under a few buttons. It glides to its new width when they change. */
export declare function ToolbarGroup({ label, material, className, ref, children, ...rest }: ToolbarGroupProps): import("react").JSX.Element;
export interface TopBarProps extends Omit<ComponentProps<"header">, "title"> {
    title: ReactNode;
    /** Buttons on both sides, on glass of their own. */
    leading?: ReactNode;
    trailing?: ReactNode;
    /** Shows the title large under the bar. As the page scrolls it shrinks away and the small one appears. */
    largeTitle?: boolean;
    /** What scrolls, if it isn't the page. */
    scrollContainer?: RefObject<HTMLElement | null>;
}
export declare function TopBar({ title, leading, trailing, largeTitle, scrollContainer, className, ref, ...rest }: TopBarProps): import("react").JSX.Element;

