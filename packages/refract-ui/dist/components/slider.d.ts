import { type ComponentProps, type ReactNode } from "react";
export interface SliderProps extends Omit<ComponentProps<"input">, "value" | "defaultValue" | "min" | "max" | "step" | "type" | "size"> {
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    /** Once, when it is let go or moved with a key. */
    onValueCommit?: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    /** A dot at each step, and the thumb rests only there. */
    marks?: boolean;
    label?: ReactNode;
    showValue?: boolean;
    /** The value as people read and hear it. */
    formatValue?: (value: number) => string;
}
export declare function Slider({ value: given, defaultValue, onValueChange, onValueCommit, min, max, step, marks, label, showValue, formatValue, disabled, readOnly, className, style, ref, onChange, ...rest }: SliderProps): import("react").JSX.Element;

