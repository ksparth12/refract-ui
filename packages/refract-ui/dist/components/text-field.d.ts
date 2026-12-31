import { type ReactNode, type ComponentProps } from "react";
import { type FieldTexts } from "./field.js";
interface Shared extends FieldTexts {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** An icon or a unit, before and after the text. */
    leading?: ReactNode;
    trailing?: ReactNode;
}
export interface TextFieldProps extends Shared, Omit<ComponentProps<"input">, keyof Shared | "size"> {
}
export interface TextAreaProps extends Shared, Omit<ComponentProps<"textarea">, keyof Shared | "rows"> {
    minRows?: number;
    /** It scrolls from here on. */
    maxRows?: number;
}
export declare function TextField({ value: given, defaultValue, onValueChange, label, help, error, leading, trailing, className, style, ref, onChange, type, ...rest }: TextFieldProps): import("react").JSX.Element;
export declare function TextArea({ value: given, defaultValue, onValueChange, label, help, error, leading, trailing, minRows, maxRows, className, style, ref, onChange, ...rest }: TextAreaProps): import("react").JSX.Element;
