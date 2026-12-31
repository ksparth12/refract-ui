import { type ReactNode } from "react";
export interface FieldTexts {
    label?: ReactNode;
    help?: ReactNode;
    /** Marks the field as wrong and is read out. */
    error?: ReactNode;
}
