import { type ComponentProps, type ReactElement, type ReactNode } from "react";
import type { Material } from "../core/look.js";
import { type Detent } from "../core/modal.js";
import { type OpenProps, type WithClose } from "../core/trigger.js";
export type { Detent } from "../core/modal.js";
interface Shared extends OpenProps, Omit<ComponentProps<"div">, "title" | "role" | "children"> {
    /** The control that opens it. Without one, use `open`. */
    trigger?: ReactElement;
    /** Its name. Where it shouldn't be seen, give `aria-label` instead. */
    title?: ReactNode;
    description?: ReactNode;
    /** Buttons at its end. */
    actions?: WithClose;
    /** Escape, a press outside and a throw close it. */
    dismissible?: boolean;
    material?: Material;
    children?: WithClose;
}
export interface DialogProps extends Shared {
    /** `alertdialog` for a question that has to be answered: a press outside doesn't close it. */
    role?: "dialog" | "alertdialog";
}
export interface SideDrawerProps extends Shared {
    side?: "start" | "end";
}
export interface BottomSheetProps extends Shared {
    /** The heights it stops at: shares of the window, or `content` for as high as what is in it. */
    detents?: Detent[];
    /** Which one of them. */
    detent?: number;
    defaultDetent?: number;
    onDetentChange?: (index: number) => void;
    /** The name of the grip, a button that goes on to the next height. */
    gripLabel?: string;
}
export declare function Dialog(props: DialogProps): import("react").JSX.Element;
export declare function SideDrawer({ side, ...rest }: SideDrawerProps): import("react").JSX.Element;
export declare function BottomSheet({ detents, detent: given, defaultDetent, onDetentChange, gripLabel, ...rest }: BottomSheetProps): import("react").JSX.Element;

