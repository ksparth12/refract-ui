import { type ComponentProps, type ReactElement } from "react";
import { type Tone, type Size, type Material } from "../core/look.js";
export interface ButtonProps extends ComponentProps<"button"> {
    /** `glass` is flat on other glass. `plain` is only its label. */
    variant?: "glass" | "prominent" | "plain";
    tone?: Tone;
    /** Any CSS color: fills a prominent button, and colors the label of the others. */
    tint?: string;
    size?: Size;
    shape?: "capsule" | "circle";
    material?: Material;
    /** Makes it a toggle. */
    pressed?: boolean;
    defaultPressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
    /** Another element, such as `<a href="/x" />` or a router's link. */
    render?: ReactElement<Record<string, unknown>>;
}
export declare function Button({ variant, tone, tint, size, shape, material, pressed, defaultPressed, onPressedChange, render, disabled, className, style, children, ref, onClick, ...rest }: ButtonProps): import("react").JSX.Element;

