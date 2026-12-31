import { type ComponentProps, type ReactElement } from "react";
import { type Side, type FloatAlign } from "../core/float.js";
import type { Material } from "../core/look.js";
import { type OpenProps, type WithClose } from "../core/trigger.js";
export interface PopoverProps extends OpenProps, Omit<ComponentProps<"div">, "children"> {
    /** The control it points at. */
    trigger: ReactElement;
    /** The name of the panel. */
    label: string;
    side?: Side;
    align?: FloatAlign;
    arrow?: boolean;
    material?: Material;
    children: WithClose;
}
/** `className`, `style` and native props go to the panel. */
export declare function Popover({ open: given, defaultOpen, onOpenChange, trigger, label, side, align, arrow, material, children, className, onKeyDown, ref, ...rest }: PopoverProps): import("react").JSX.Element;

