import { type ComponentProps, type ReactNode, type ReactElement } from "react";
import { type Side, type FloatAlign } from "../core/float.js";
import type { Material } from "../core/look.js";
import type { OpenProps } from "../core/trigger.js";
export interface HoverCardProps extends OpenProps, Omit<ComponentProps<"div">, "content" | "children" | "ref"> {
    /** The preview. A finger opens it by holding the link. It is extra: what it says must be found behind the link too. */
    content: ReactNode;
    side?: Side;
    align?: FloatAlign;
    openDelay?: number;
    closeDelay?: number;
    material?: Material;
    /** One element that can have a ref, usually a link. */
    children: ReactElement;
}
/** `className`, `style` and native props go to the card. */
export declare function HoverCard({ content, side, align, openDelay, closeDelay, open: given, defaultOpen, onOpenChange, material, className, children, ...rest }: HoverCardProps): import("react").JSX.Element;

