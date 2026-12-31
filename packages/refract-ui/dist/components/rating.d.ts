import { type ComponentProps, type ReactNode } from "react";
import type { Material } from "../core/look.js";
export interface RatingProps extends Omit<ComponentProps<"input">, "value" | "defaultValue" | "max" | "min" | "step" | "type" | "size"> {
    /** How many stars are lit. 0 is no rating yet. Read only, it may lie between two. */
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    /** How many stars there are. */
    max?: number;
    label?: ReactNode;
    help?: ReactNode;
    error?: ReactNode;
    /** The value as people hear it. */
    formatValue?: (value: number, max: number) => string;
    material?: Material;
}
/** Stars on glass. A finger drawn along them lifts a lens that goes from star to star. */
export declare function Rating({ value: given, defaultValue, onValueChange, max: asked, label, help, error, formatValue, material, disabled, readOnly, className, style, ref, onChange, ...rest }: RatingProps): import("react").JSX.Element;

