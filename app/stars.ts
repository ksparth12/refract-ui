import { createContext } from "react-router";

/** Asks for the stars on GitHub. The Worker says how (workers/stars.ts). */
export const askStars = createContext<() => Promise<number | undefined>>(async () => undefined);

/** Where an open page asks for them again. */
export const STARS_PATH = "/stats/stars";
