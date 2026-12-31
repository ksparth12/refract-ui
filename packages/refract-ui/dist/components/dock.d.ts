import { type ComponentProps, type ReactNode, type ReactElement } from "react";
import type { Material } from "../core/look.js";
export interface DockProps extends ComponentProps<"nav"> {
    /** Read out as the name of the navigation. */
    label?: string;
    /** Whether what is under the pointer grows. */
    magnify?: boolean;
    material?: Material;
}
/** A row of apps on glass. The one under the pointer grows, its neighbors less, and the glass makes room for them. */
export declare function Dock({ label, magnify, material, className, children, ref, ...rest }: DockProps): import("react").JSX.Element;
export interface DockItemProps extends Omit<ComponentProps<"button">, "color"> {
    /** Its name: read out, and shown over it. */
    label: string;
    /** Marked with a dot, as the one that is open. */
    current?: boolean;
    /** Any CSS color, behind the icon. */
    color?: string;
    /** An icon, or a picture that fills it. */
    children: ReactNode;
    /** Another element, such as `<a href="/x" />` or a router's link. */
    render?: ReactElement<Record<string, unknown>>;
}
export declare function DockItem({ label, current, color, render, disabled, className, style, children, ...rest }: DockItemProps): import("react").JSX.Element;

