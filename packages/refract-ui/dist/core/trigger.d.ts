import { type ReactNode } from "react";
export interface OpenProps {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
}
export type WithClose = ReactNode | ((panel: {
    close: () => void;
}) => ReactNode);
