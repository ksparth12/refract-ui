import { type ReactNode, type ReactElement } from "react";
import { type Side, type FloatAlign } from "../core/float.js";
import type { Material } from "../core/look.js";
/** Gives all tooltips in it the same delay. */
export declare function TooltipGroup({ delay, children }: {
    delay?: number;
    children: ReactNode;
}): import("react").JSX.Element;
export interface TooltipProps {
    /** A few words. */
    content: ReactNode;
    side?: Side;
    align?: FloatAlign;
    /** Milliseconds a pointer has to rest. */
    delay?: number;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    material?: Material;
    className?: string;
    /** One element that can have a ref. */
    children: ReactElement;
}
export declare function Tooltip({ content, side, align, delay, open: given, onOpenChange, material, className, children }: TooltipProps): import("react").JSX.Element;

