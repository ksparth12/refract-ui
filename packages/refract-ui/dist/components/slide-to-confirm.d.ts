import { type ComponentProps, type ReactNode } from "react";
import type { Tone, Material } from "../core/look.js";
export interface SlideToConfirmProps extends Omit<ComponentProps<"button">, "children" | "type"> {
    /** What will happen, such as "Slide to pay". */
    label: ReactNode;
    /** What it says afterwards. */
    doneLabel?: ReactNode;
    confirmed?: boolean;
    defaultConfirmed?: boolean;
    onConfirmedChange?: (confirmed: boolean) => void;
    /** Its color once confirmed: green, the accent, or red for what deletes something. */
    tone?: Tone;
    material?: Material;
}
/** For what can't be taken back: drawn all the way to the end, it counts. A tap does nothing, so it never happens by mistake. */
export declare function SlideToConfirm({ label, doneLabel, confirmed, defaultConfirmed, onConfirmedChange, tone, material, disabled, className, style, onClick, ref, ...rest }: SlideToConfirmProps): import("react").JSX.Element;

