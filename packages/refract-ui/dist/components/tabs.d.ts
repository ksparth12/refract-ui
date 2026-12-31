import { type ComponentProps } from "react";
import type { Material } from "../core/look.js";
export interface TabsProps extends Omit<ComponentProps<"div">, "defaultValue" | "onChange"> {
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string) => void;
}
export declare function Tabs({ value: given, defaultValue, onValueChange, className, ...rest }: TabsProps): import("react").JSX.Element;
export interface TabListProps extends ComponentProps<"div"> {
    /** Read out as the name of the row. */
    label?: string;
    material?: Material;
}
export declare function TabList({ label, material, className, children, ref, onKeyDown, ...rest }: TabListProps): import("react").JSX.Element;
export interface TabProps extends Omit<ComponentProps<"button">, "value"> {
    value: string;
}
export declare function Tab({ value, disabled, className, children, onClick, ...rest }: TabProps): import("react").JSX.Element;
export interface TabPanelProps extends ComponentProps<"div"> {
    value: string;
}
/** All panels lie in one place, as large as the largest, so nothing around them moves. */
export declare function TabPanel({ value, className, ...rest }: TabPanelProps): import("react").JSX.Element;

