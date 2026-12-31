import { type ComponentProps, type ReactNode } from "react";
import type { Material } from "../core/look.js";
import { type FieldTexts } from "./field.js";
export interface ComboboxProps extends FieldTexts, Omit<ComponentProps<"input">, "value" | "defaultValue" | "size" | "type" | "list"> {
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string | null) => void;
    inputValue?: string;
    onInputValueChange?: (text: string) => void;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Whether an option stays in the list for what has been typed. */
    filter?: (option: {
        value: string;
        text: string;
    }, typed: string) => boolean;
    emptyText?: ReactNode;
    /** Takes any text, also one that isn't in the list. */
    allowCustomValue?: boolean;
    /** Read out while someone types. */
    countText?: (count: number) => string;
    /** The name of the button that opens the list. */
    listLabel?: string;
    material?: Material;
    children?: ReactNode;
}
export declare function Combobox({ value: given, defaultValue, onValueChange, inputValue, onInputValueChange, open: givenOpen, defaultOpen, onOpenChange, filter, emptyText, allowCustomValue, countText, listLabel, label, help, error, name, form, required, disabled, readOnly, material, className, style, ref, onChange, onKeyDown, onBlur, children, ...rest }: ComboboxProps): import("react").JSX.Element;

