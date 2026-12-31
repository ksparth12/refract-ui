import { type ComponentProps, type ReactNode, type Ref } from "react";
type NativeInput = Omit<ComponentProps<"input">, "checked" | "defaultChecked" | "type" | "size" | "children" | "value">;
export interface CheckboxProps extends NativeInput {
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    /** Shows a dash: some of the things under it are chosen. */
    indeterminate?: boolean;
    invalid?: boolean;
    /** What the form sends when it is checked. */
    value?: string;
    description?: ReactNode;
    children?: ReactNode;
}
export declare function Checkbox({ checked: given, defaultChecked, onCheckedChange, indeterminate, invalid, readOnly, disabled, description, children, className, style, ref, onChange, onClick, ...rest }: CheckboxProps): import("react").JSX.Element;
export interface RadioGroupProps extends Omit<ComponentProps<"div">, "defaultValue" | "onChange"> {
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string) => void;
    label?: ReactNode;
    name?: string;
    form?: string;
    orientation?: "vertical" | "horizontal";
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    invalid?: boolean;
}
export declare function RadioGroup({ value: given, defaultValue, onValueChange, label, name, form, orientation, disabled, readOnly, required, invalid, className, children, ref, ...rest }: RadioGroupProps): import("react").JSX.Element;
export interface RadioProps extends NativeInput {
    value: string;
    description?: ReactNode;
    children?: ReactNode;
    ref?: Ref<HTMLInputElement>;
}
export declare function Radio({ value, description, disabled, className, style, children, onChange, onClick, ...rest }: RadioProps): import("react").JSX.Element;
