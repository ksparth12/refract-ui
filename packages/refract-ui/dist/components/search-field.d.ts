import { type ComponentProps, type ReactNode } from "react";
import { type Material } from "../core/look.js";
export interface SearchFieldProps extends Omit<ComponentProps<"input">, "value" | "defaultValue" | "type" | "size"> {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Enter, with what has been typed. */
    onSearch?: (text: string) => void;
    clearLabel?: string;
    loading?: boolean;
    material?: Material;
}
/** `className` and `style` go to the field, everything else to its input. */
export declare function SearchField({ value: given, defaultValue, onValueChange, onSearch, clearLabel, loading, material: ownMaterial, placeholder, className, style, ref, onChange, onKeyDown, disabled, ...rest }: SearchFieldProps): import("react").JSX.Element;
export interface MessageFieldProps extends Omit<ComponentProps<"textarea">, "value" | "defaultValue" | "rows"> {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Gets the text without space around it. A field that holds its own value is emptied afterwards. */
    onSend?: (text: string) => void;
    sendLabel?: string;
    minRows?: number;
    maxRows?: number;
    /** A button before the text, such as one that adds a photo. */
    leading?: ReactNode;
    material?: Material;
}
export declare function MessageField({ value: given, defaultValue, onValueChange, onSend, sendLabel, minRows, maxRows, leading, material, placeholder, className, style, ref, onChange, onKeyDown, disabled, ...rest }: MessageFieldProps): import("react").JSX.Element;

