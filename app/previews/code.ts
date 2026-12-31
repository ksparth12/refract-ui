import { SITE } from "~/site";
import type { Code } from "../../plugins/code";

// Apart from the list of components, so that only pages which show the code load it.
const codes = import.meta.glob<Code>("./*.tsx", { query: "?code", import: "default", eager: true });

/** Pictures a demo shows come from this site, wherever its code ends up. */
const hosted = (code: string) => code.replaceAll("/scenes/", `${SITE}/scenes/`);

/** The code of a demo, as written and in color. */
export const codeOf = (id: string): Code => {
	const { text, html } = codes[`./${id}.tsx`];
	return { text: hosted(text), html: hosted(html) };
};
