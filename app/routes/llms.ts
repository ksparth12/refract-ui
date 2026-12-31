import { DOC_LIST } from "~/docs";
import { TERMS, componentList, setup, text } from "~/markdown";
import { ALL_PATH } from "~/previews";
import { SITE, markdownPath } from "~/site";

/** The site in short, for coding agents (llmstxt.org). Its links lead to Markdown. */
export const loader = () =>
	text(`# Refract UI

> Liquid Glass UI component library for React. The glass bends and blurs the picture behind it.

${setup()}

## Docs

${DOC_LIST.map((doc) => `- [${doc.title}](${SITE}${markdownPath(doc.path)}): ${doc.about}`).join("\n")}
- [API reference](${SITE}/api.md): Every component, its props and the CSS properties.
- [All components](${SITE}${markdownPath(ALL_PATH)}): The list below, on its own.
- [Everything in one file](${SITE}/llms-full.txt): The docs, the reference and the code of every component.

${componentList()}

## License

${TERMS}
`);
