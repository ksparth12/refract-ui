import { type ReactElement, type ComponentProps, type ReactNode } from "react";
import type { Material } from "../core/look.js";
import { type Align } from "../core/morph.js";
export interface MenuProps {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** The control that turns into the menu, usually a Button. */
    trigger: ReactElement<ComponentProps<"button">>;
    /** Read out as the name of the list. Left out, it is the trigger's. */
    label?: string;
    align?: Align;
    material?: Material;
    children: ReactNode;
}
export declare function Menu({ open: given, defaultOpen, onOpenChange, trigger, label, align, material, children }: MenuProps): import("react").JSX.Element;
/** An event that a handler can stop, to keep the menu open. */
export interface MenuSelectEvent {
    preventDefault: () => void;
    defaultPrevented: boolean;
}
interface RowProps extends Omit<ComponentProps<"button">, "onSelect"> {
    icon?: ReactNode;
    shortcut?: string;
    tone?: "neutral" | "danger";
    onSelect?: (event: MenuSelectEvent) => void;
    render?: ReactElement<Record<string, unknown>>;
}
export interface MenuItemProps extends RowProps {
}
export declare function MenuItem(props: MenuItemProps): import("react").JSX.Element;
export interface MenuCheckboxItemProps extends Omit<RowProps, "icon"> {
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
}
export declare function MenuCheckboxItem({ checked: given, defaultChecked, onCheckedChange, onSelect, ...rest }: MenuCheckboxItemProps): import("react").JSX.Element;
export interface MenuGroupProps extends ComponentProps<"div"> {
    label?: string;
}
export declare function MenuGroup({ label, className, children, ...rest }: MenuGroupProps): import("react").JSX.Element;
export interface MenuRadioGroupProps extends Omit<MenuGroupProps, "defaultValue"> {
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string) => void;
}
export declare function MenuRadioGroup({ value: given, defaultValue, onValueChange, ...rest }: MenuRadioGroupProps): import("react").JSX.Element;
export interface MenuRadioItemProps extends Omit<RowProps, "icon" | "value"> {
    value: string;
}
export declare function MenuRadioItem({ value, onSelect, ...rest }: MenuRadioItemProps): import("react").JSX.Element;
export declare function MenuSeparator({ className, ...rest }: ComponentProps<"div">): import("react").JSX.Element;
export interface SubmenuProps {
    label: string;
    icon?: ReactNode;
    disabled?: boolean;
    children: ReactNode;
}
export declare function Submenu({ label, icon, disabled, children }: SubmenuProps): import("react").JSX.Element;
