import { type ComponentProps, type ReactNode } from "react";
import type { Material } from "../core/look.js";
import { type Align } from "../core/morph.js";
export interface ExpandingPanelProps extends Omit<ComponentProps<"div">, "children"> {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** What the small control shows. */
    compact: ReactNode;
    /** The name of the control and of the panel. */
    label: string;
    align?: Align;
    material?: Material;
    disabled?: boolean;
    children: ReactNode | ((panel: {
        close: () => void;
    }) => ReactNode);
}
/** `className`, `style` and native props go to the panel. The control has the size of what it shows. */
export declare function ExpandingPanel({ open: given, defaultOpen, onOpenChange, compact, label, align, material, disabled, children, className, ref, ...rest }: ExpandingPanelProps): import("react").JSX.Element;

