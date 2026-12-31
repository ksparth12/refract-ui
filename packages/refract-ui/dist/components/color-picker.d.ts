import { type ComponentProps, type ReactNode, type RefObject } from "react";
import type { Material } from "../core/look.js";
import { type FieldTexts } from "./field.js";
declare const TEXTS: {
    color: string;
    close: string;
    way: string;
    grid: string;
    spectrum: string;
    sliders: string;
    hue: string;
    lightness: string;
    red: string;
    green: string;
    blue: string;
    opacity: string;
    hex: string;
    copy: string;
    copied: string;
    pick: string;
    swatches: string;
};
type Texts = typeof TEXTS;
export interface ColorPickerProps extends FieldTexts, Omit<ComponentProps<"button">, "value" | "defaultValue"> {
    /** `#rrggbb`, and `#rrggbbaa` with `alpha`. */
    value?: string;
    defaultValue?: string;
    /** On every change, also in the middle of a drag. */
    onValueChange?: (value: string) => void;
    /** Once, when a thumb is let go or a color is picked. */
    onValueCommit?: (value: string) => void;
    /** Colors to take with one press. Five are there by default; `[]` for none. */
    swatches?: string[];
    /** Words at the start of the button, such as "More colors". It is then as wide as the place it is in. */
    children?: ReactNode;
    /** What is being colored. On a wide screen the panel opens beside it, so that it stays in view. */
    beside?: RefObject<HTMLElement | null>;
    /** Adds an opacity slider. */
    alpha?: boolean;
    name?: string;
    readOnly?: boolean;
    material?: Material;
    /** What screen readers call a color. In English if left out. */
    nameColor?: (hex: string) => string;
    texts?: Partial<Texts>;
}
export declare function ColorPicker({ value: given, defaultValue, onValueChange, onValueCommit, swatches, beside, nameColor, alpha, label, help, error, name, form, disabled, readOnly, material, texts: own, className, style, children, ref, ...rest }: ColorPickerProps): import("react").JSX.Element;
