import { type ComponentProps, type ReactNode } from "react";
export interface CompareProps extends Omit<ComponentProps<"input">, "value" | "defaultValue" | "type" | "min" | "max" | "size" | "crossOrigin"> {
    /** URL of the picture on the left. It gives the whole its height, unless that is set. */
    before: string;
    /** URL of the picture on the right. */
    after: string;
    /** Short words in the corners, which screen readers get as the names of the pictures. */
    beforeLabel?: ReactNode;
    afterLabel?: ReactNode;
    /** Share of the width that shows the first picture: 0 to 100. */
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    /** For pictures from another site. Without its permission the drop is frosted instead of clear. */
    crossOrigin?: "anonymous" | "use-credentials";
}
/** Two pictures of one thing, and a drop of glass on the line between them. */
export declare function Compare({ before, after, beforeLabel, afterLabel, value: given, defaultValue, onValueChange, crossOrigin, disabled, className, style, ref, onChange, ...rest }: CompareProps): import("react").JSX.Element;

