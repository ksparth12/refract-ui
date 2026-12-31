import { type ComponentProps, type ReactNode } from "react";
import type { Material } from "../core/look.js";
export interface CodeFieldProps extends Omit<ComponentProps<"input">, "value" | "defaultValue" | "type" | "size" | "maxLength"> {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Once, when the last character is in. The place to check the code. */
    onComplete?: (value: string) => void;
    /** How many characters it has: up to 8. */
    length?: number;
    /** Letters count too, and are written large. */
    letters?: boolean;
    /** What came of the check. Rejected, the next character starts a new code. */
    status?: "accepted" | "rejected";
    label?: ReactNode;
    help?: ReactNode;
    error?: ReactNode;
    material?: Material;
}
/** A code from a message, one drop for each character. Complete, they flow into one; rejected, they come apart again. */
export declare function CodeField({ value: given, defaultValue, onValueChange, onComplete, length: asked, letters, status, label, help, error, material, readOnly, disabled, className, style, ref, onChange, onFocus, onBlur, onPaste, onSelect, ...rest }: CodeFieldProps): import("react").JSX.Element;

