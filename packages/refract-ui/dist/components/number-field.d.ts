import { type ComponentProps } from "react";
import type { Material } from "../core/look.js";
import { type FieldTexts } from "./field.js";
export interface NumberFieldProps extends FieldTexts, Omit<ComponentProps<"input">, "value" | "defaultValue" | "min" | "max" | "step" | "type" | "size"> {
    value?: number | null;
    defaultValue?: number | null;
    onValueChange?: (value: number | null) => void;
    min?: number;
    max?: number;
    step?: number;
    /** For Page Up and Page Down. */
    largeStep?: number;
    /** Currency, unit, decimals: as for `Intl.NumberFormat`. */
    format?: Intl.NumberFormatOptions;
    locale?: string;
    decrementLabel?: string;
    incrementLabel?: string;
    material?: Material;
}
export declare function NumberField({ value: given, defaultValue, onValueChange, min, max, step, largeStep, format, locale, decrementLabel, incrementLabel, label, help, error, name, form, disabled, readOnly, required, material, className, style, ref, onBlur, onKeyDown, ...rest }: NumberFieldProps): import("react").JSX.Element;

