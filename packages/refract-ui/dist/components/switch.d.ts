import { type ComponentProps, type ReactNode } from "react";
export interface SwitchProps extends Omit<ComponentProps<"input">, "checked" | "defaultChecked" | "type" | "size" | "children"> {
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    invalid?: boolean;
    /** A visible label. A click on it counts too. */
    children?: ReactNode;
}
export declare function Switch({ checked: given, defaultChecked, onCheckedChange, invalid, readOnly, disabled, className, style, children, ref, onChange, onClick, ...rest }: SwitchProps): import("react").JSX.Element;

