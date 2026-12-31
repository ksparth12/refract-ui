import type { ComponentProps, ReactNode } from "react";
export interface ProgressProps extends Omit<ComponentProps<"div">, "children"> {
    /** `null` when it isn't known yet how far it is. */
    value: number | null;
    max?: number;
    shape?: "bar" | "ring";
    label?: ReactNode;
    showValue?: boolean;
    formatValue?: (value: number, max: number) => string;
}
export declare function Progress({ value, max, shape, label, showValue, formatValue, className, style, ref, ...rest }: ProgressProps): import("react").JSX.Element;

