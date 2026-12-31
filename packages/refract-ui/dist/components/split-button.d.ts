import { type ReactNode } from "react";
import type { ButtonProps } from "./button.js";
export interface SplitButtonProps extends Omit<ButtonProps, "shape" | "render" | "pressed" | "defaultPressed" | "onPressedChange"> {
    /** Menu items for the second part. */
    menu: ReactNode;
    menuLabel?: string;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
}
/** One piece of glass with an action, and a menu with more like it. */
export declare function SplitButton({ menu: items, menuLabel, open, defaultOpen, onOpenChange, variant, tone, tint, size, material, disabled, className, style, children, ref, ...rest }: SplitButtonProps): import("react").JSX.Element;

