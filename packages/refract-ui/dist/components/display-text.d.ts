import { type ComponentProps } from "react";
import type { Material } from "../core/look.js";
export interface DisplayTextProps extends Omit<ComponentProps<"span">, "children"> {
    children: string | number | readonly (string | number)[];
    /** Characters that may come later, such as all digits. They are made ready in advance. */
    glyphs?: string;
    material?: Material;
}
/** Large text made of glass. The words stay in the page for reading, searching and copying. */
export declare function DisplayText({ children, glyphs, material: given, className, ref, ...rest }: DisplayTextProps): import("react").JSX.Element;

