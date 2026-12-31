import { type ComponentProps, type ReactNode } from "react";
import type { Material } from "../core/look.js";
export interface ActionButtonProps extends Omit<ComponentProps<"button">, "children"> {
    /** What the button is for, for screen readers. */
    label: string;
    /** Stands in for the plus. */
    icon?: ReactNode;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Where the actions go, and which edge of the button they line up with. */
    side?: "top" | "bottom";
    align?: "start" | "end";
    material?: Material;
    /** Up to seven of ActionItem. */
    children: ReactNode;
}
/** One round button for the main things to do. Pressed, the actions drip out of it, one after the other. */
export declare function ActionButton({ label, icon, open: given, defaultOpen, onOpenChange, side, align, material, disabled, className, style, onClick, ref, children, ...rest }: ActionButtonProps): import("react").JSX.Element;
export interface ActionItemProps extends ComponentProps<"button"> {
    icon?: ReactNode;
}
/** One action. It closes the button after its `onClick`, unless that calls `event.preventDefault()`. */
export declare function ActionItem({ icon, className, children, onClick, ...rest }: ActionItemProps): import("react").JSX.Element;

