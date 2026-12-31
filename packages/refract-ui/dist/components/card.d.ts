import { type ComponentProps, type ReactNode } from "react";
import type { Material } from "../core/look.js";
export interface CardProps extends ComponentProps<"div"> {
    heading?: ReactNode;
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
    description?: ReactNode;
    /** Buttons at the bottom. */
    actions?: ReactNode;
    material?: Material;
}
export declare function Card({ heading, headingLevel, description, actions, material, className, children, ref, ...rest }: CardProps): import("react").JSX.Element;

