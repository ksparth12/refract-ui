import { type ComponentProps, type ReactNode } from "react";
import type { Material } from "../core/look.js";
interface Common extends Omit<ComponentProps<"div">, "defaultValue" | "onChange"> {
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    disabled?: boolean;
    material?: Material;
}
interface Single extends Common {
    type?: "single";
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string | null) => void;
}
interface Multiple extends Common {
    type: "multiple";
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
}
export type AccordionProps = Single | Multiple;
export declare function Accordion({ type, value, defaultValue, onValueChange, headingLevel, disabled, material, className, children, ref, ...rest }: AccordionProps): import("react").JSX.Element;
export interface AccordionItemProps extends ComponentProps<"div"> {
    value: string;
    heading: ReactNode;
    icon?: ReactNode;
    disabled?: boolean;
}
export declare function AccordionItem({ value, heading, icon, disabled, className, children, ...rest }: AccordionItemProps): import("react").JSX.Element;
