import { type ReactNode } from "react";
import type { Material } from "../core/look.js";
export interface ToastOptions {
    title: ReactNode;
    description?: ReactNode;
    tone?: "neutral" | "success" | "danger";
    /** In place of the sign of its tone. */
    icon?: ReactNode;
    action?: {
        label: string;
        onClick: () => void;
    };
    /** Milliseconds, or Infinity. It waits while a pointer or the focus is on it. */
    duration?: number;
}
declare function show(options: ToastOptions | string): string;
/** Shows a message and returns its id. */
export declare const toast: typeof show & {
    /** Without an id, all of them. */
    dismiss: (id?: string) => void;
    update: (id: string, options: Partial<ToastOptions>) => void;
};
export interface ToasterProps {
    position?: "top" | "top-start" | "top-end" | "bottom" | "bottom-start" | "bottom-end";
    /** How many are there at once. Older ones make room. */
    limit?: number;
    /** The name of the area. */
    label?: string;
    closeLabel?: string;
    material?: Material;
    className?: string;
}
/** Put it once into the provider. */
export declare function Toaster({ position, limit, label, closeLabel, material: given, className }: ToasterProps): import("react").ReactPortal | null;
