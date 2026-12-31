import { TERMS, everything, setup, text } from "~/markdown";

/** The whole site in one text, for tools that read a single file. */
export const loader = async () =>
	text(`# Refract UI

> Liquid Glass UI component library for React. The glass bends and blurs the picture behind it.

${setup()}

${TERMS}

${await everything()}
`);
