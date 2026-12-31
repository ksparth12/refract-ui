import { type ComponentProps } from "react";
import { type Material } from "./look.js";
/** The look around a component. */
export declare function useGlass(): {
    dark: boolean;
    material: Material;
};
export interface GlassProviderProps extends ComponentProps<"div"> {
    /** URL of the picture behind everything. Without it the glass lies over the page. */
    backdrop?: string;
    backdropCrossOrigin?: "anonymous" | "use-credentials";
    material?: Material;
    /** `auto` follows the page. */
    theme?: "auto" | "light" | "dark";
    /** Where the light comes from, in degrees clockwise from the top. */
    lightAngle?: number;
    /**
     * `page`: dialogs, lists and messages use the whole window. `area`: they stay in this element, are cut off at its edges,
     * and only what is in it waits for a dialog. Left out, it is as in the provider around this one.
     */
    overlays?: "page" | "area";
}
export declare function GlassProvider({ backdrop: given, backdropCrossOrigin, material: ownMaterial, theme, lightAngle, overlays, className, children, ref, ...rest }: GlassProviderProps): import("react").JSX.Element;

