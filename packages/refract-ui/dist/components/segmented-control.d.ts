import { type ComponentProps, type ReactNode } from "react";
import type { Material } from "../core/look.js";
export interface SegmentedControlProps extends Omit<ComponentProps<"div">, "defaultValue" | "onChange"> {
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string) => void;
    /** Read out as the name of the group. */
    label?: string;
    name?: string;
    form?: string;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    material?: Material;
}
export declare function SegmentedControl({ value: given, defaultValue, onValueChange, label, name, form, disabled, readOnly, required, material, className, children, ref, ...rest }: SegmentedControlProps): import("react").JSX.Element;
export interface SegmentProps extends Omit<ComponentProps<"input">, "value" | "type" | "checked" | "name" | "children"> {
    value: string;
    children: ReactNode;
}
export declare function Segment({ value, disabled, className, style, children, onChange, ...rest }: SegmentProps): import("react").JSX.Element;

