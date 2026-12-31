import { type ComponentProps, type ReactNode } from "react";
import type { Material } from "../core/look.js";
import { type FieldTexts } from "./field.js";
export interface SelectOptionProps {
    value: string;
    icon?: ReactNode;
    description?: ReactNode;
    disabled?: boolean;
    /** What typing finds and the field shows, when the children aren't only text. */
    textValue?: string;
    children?: ReactNode;
}
export interface SelectGroupProps {
    label: string;
    children?: ReactNode;
}
/** Only describes an option. Select and Combobox read it and draw the row. */
export declare function SelectOption(_: SelectOptionProps): ReactNode;
export declare function SelectGroup(_: SelectGroupProps): ReactNode;
export interface SelectProps extends FieldTexts, Omit<ComponentProps<"button">, "value" | "defaultValue" | "onChange"> {
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string) => void;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    placeholder?: string;
    /** What the list says while it has no options. */
    emptyText?: string;
    required?: boolean;
    readOnly?: boolean;
    material?: Material;
    /** SelectOption and SelectGroup, also in fragments, but not inside components of your own. */
    children?: ReactNode;
}
export declare function Select({ value: given, defaultValue, onValueChange, open: givenOpen, defaultOpen, onOpenChange, placeholder, emptyText, label, help, error, name, form, required, readOnly, disabled, material, className, style, ref, onClick, onPointerDown, onMouseDown, onKeyDown, children, ...rest }: SelectProps): import("react").JSX.Element;

