import { type ReactNode } from "react";
import type { Material } from "../core/look.js";
import type { OpenProps } from "../core/trigger.js";
import type { MenuSelectEvent } from "./menu.js";
export interface CommandItemProps {
    icon?: ReactNode;
    shortcut?: string;
    /** More words that find it. */
    keywords?: string[];
    disabled?: boolean;
    /** What typing finds, when the children aren't only text. */
    textValue?: string;
    /** `event.preventDefault()` keeps the palette open. */
    onSelect?: (event: MenuSelectEvent) => void;
    children?: ReactNode;
}
export interface CommandGroupProps {
    label: string;
    children?: ReactNode;
}
/** Only describes a command. The palette reads it and draws the row. */
export declare function CommandItem(_: CommandItemProps): ReactNode;
export declare function CommandGroup(_: CommandGroupProps): ReactNode;
export interface CommandPaletteProps extends OpenProps {
    /** Such as `mod+k`: ⌘ on a Mac, Ctrl elsewhere. Null for none. */
    hotkey?: string | null;
    placeholder?: string;
    label?: string;
    emptyText?: ReactNode;
    filter?: (item: {
        text: string;
        keywords: string[];
    }, typed: string) => boolean;
    /** Read out while someone types. */
    countText?: (count: number) => string;
    material?: Material;
    className?: string;
    /** CommandItem and CommandGroup, also in fragments, but not inside components of your own. */
    children?: ReactNode;
}
export declare function CommandPalette({ open: given, defaultOpen, onOpenChange, hotkey, placeholder, label, emptyText, filter, countText, material, className, children }: CommandPaletteProps): import("react").JSX.Element;

