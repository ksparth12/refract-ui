import { createContext, useRouteLoaderData } from "react-router";

/** Asks for the stars on GitHub. The Worker says how (workers/stars.ts). */
export const askStars = createContext<() => Promise<number | undefined>>(async () => undefined);

/** How many stars there are on GitHub, or nothing if that isn't known. */
export const useStars = () => useRouteLoaderData<{ stars?: number }>("root")?.stars;
