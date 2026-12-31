import { type ReactNode, type ReactElement } from "react";
import type { Material } from "../core/look.js";
export interface ContextMenuProps {
    /** MenuItem and everything else a Menu can hold. */
    menu: ReactNode;
    /** The name of the list. */
    label: string;
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
    material?: Material;
    /** One element that can have a ref. */
    children: ReactElement;
}
export declare function ContextMenu({ menu, label, onOpenChange, disabled, material, children }: ContextMenuProps): import("react").JSX.Element;

