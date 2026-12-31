import { type ComponentProps } from "react";
import type { Material } from "../core/look.js";
import { TEXTS } from "./dates.js";
import { type FieldTexts } from "./field.js";
export interface DatePickerProps extends FieldTexts, Omit<ComponentProps<"button">, "value" | "defaultValue"> {
    value?: Date | null;
    defaultValue?: Date | null;
    onValueChange?: (value: Date | null) => void;
    mode?: "date" | "time" | "datetime";
    min?: Date;
    max?: Date;
    isDateDisabled?: (date: Date) => boolean;
    locale?: string;
    /** 0 is Sunday. Left out, it follows the locale. */
    weekStartsOn?: number;
    minuteStep?: number;
    placeholder?: string;
    /** Sends `2026-12-31`, `18:30` or `2026-12-31T18:30`, in local time. */
    name?: string;
    required?: boolean;
    readOnly?: boolean;
    material?: Material;
    /** Words for screen readers. */
    texts?: Partial<typeof TEXTS>;
}
export declare function DatePicker({ value: given, defaultValue, onValueChange, mode, min, max, isDateDisabled, locale, weekStartsOn, minuteStep, placeholder, label, help, error, name, form, required, disabled, readOnly, material, texts: ownTexts, className, style, ref, ...rest }: DatePickerProps): import("react").JSX.Element;

