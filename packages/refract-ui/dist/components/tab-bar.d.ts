import { type ComponentProps, type ReactNode, type ReactElement } from "react";
import type { Material } from "../core/look.js";
export interface TabBarProps extends Omit<ComponentProps<"nav">, "defaultValue" | "onChange"> {
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string) => void;
    /** Read out as the name of the navigation. */
    label?: string;
    material?: Material;
}
export declare function TabBar({ value: given, defaultValue, onValueChange, label, material, className, children, ref, ...rest }: TabBarProps): import("react").JSX.Element;
export interface TabBarItemProps extends Omit<ComponentProps<"button">, "value"> {
    value: string;
    icon: ReactNode;
    /** A count or a short word at the icon. `true` shows a dot. */
    badge?: ReactNode;
    /** Another element, such as `<a href="/x" />` or a router's link. */
    render?: ReactElement<Record<string, unknown>>;
}
export declare function TabBarItem({ value, icon, badge, render, disabled, className, children, onClick, ...rest }: TabBarItemProps): import("react").JSX.Element;

