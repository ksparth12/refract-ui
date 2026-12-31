import { type ComponentProps, type ReactNode, type ReactElement } from "react";
import type { Material } from "../core/look.js";
import type { OpenProps } from "../core/trigger.js";
/**
 * For a button that opens and closes a sidebar: `<Sidebar {...sidebar.props}>` and `onClick={sidebar.toggle}`.
 * It keeps one state for wide windows and another, closed at first, for narrow ones.
 */
export declare function useSidebar({ defaultOpen }?: {
    defaultOpen?: boolean;
}): {
    open: boolean;
    setOpen: import("react").Dispatch<import("react").SetStateAction<boolean>>;
    toggle: () => void;
    props: {
        open: boolean;
        onOpenChange: import("react").Dispatch<import("react").SetStateAction<boolean>>;
    };
};
export interface SidebarProps extends OpenProps, ComponentProps<"nav"> {
    label: string;
    side?: "start" | "end";
    material?: Material;
}
/**
 * Beside the page where there is room. In a narrow window it lies over it like a drawer, closed at first,
 * and leaves when a place has been chosen.
 */
export declare function Sidebar({ open: given, defaultOpen, onOpenChange, label, side, material, className, ref, children, ...rest }: SidebarProps): import("react").JSX.Element;
export interface SidebarGroupProps extends ComponentProps<"div"> {
    label?: string;
}
export declare function SidebarGroup({ label, className, children, ...rest }: SidebarGroupProps): import("react").JSX.Element;
export interface SidebarItemProps extends ComponentProps<"button"> {
    icon?: ReactNode;
    current?: boolean;
    /** A number or a word at its end. */
    badge?: ReactNode;
    /** Another element, such as `<a href="/x" />` or a router's link. */
    render?: ReactElement<Record<string, unknown>>;
}
export declare function SidebarItem({ icon, current, badge, disabled, render, className, children, onClick, ...rest }: SidebarItemProps): import("react").JSX.Element;

