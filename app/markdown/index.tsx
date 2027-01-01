import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouterProvider, createStaticHandler, createStaticRouter } from "react-router";
import type { ComponentType } from "react";
import { DOCS, DOC_LIST, LICENSE } from "~/docs";
import { ALL_PATH, DEMOS, ENTRIES, componentPath, findEntry, headingOf, type DemoEntry } from "~/previews";
import { codeOf } from "~/previews/code";
import Glass from "~/routes/docs/glass";
import Installation from "~/routes/docs/installation";
import Introduction from "~/routes/docs/introduction";
import License from "~/routes/docs/license";
import Styling from "~/routes/docs/styling";
import Home from "~/routes/home";
import Sponsors from "~/routes/sponsors";
import layout from "~/setup/layout.tsx?code";
import styles from "~/setup/styles.css?code";
import { SITE, addCommand, markdownPath } from "~/site";
import { SPONSORS_PATH } from "~/sponsors";
import reference from "../../packages/refract-ui/API.md?raw";
import { version } from "../../packages/refract-ui/package.json";
import { fromHtml } from "./from-html";

/** The pages to read, by their address. Their Markdown is made from the page itself. */
const PAGES: Record<string, ComponentType> = {
	"/": Home,
	[DOCS.introduction.path]: Introduction,
	[DOCS.installation.path]: Installation,
	[DOCS.glass.path]: Glass,
	[DOCS.styling.path]: Styling,
	[LICENSE.path]: License,
	[SPONSORS_PATH]: Sponsors,
};

async function page(path: string) {
	const { query, dataRoutes } = createStaticHandler([{ path, Component: PAGES[path]! }]);
	const context = await query(new Request(SITE + path));
	if (context instanceof Response) throw context;
	return fromHtml(renderToStaticMarkup(<StaticRouterProvider router={createStaticRouter(dataRoutes, context)} context={context} hydrate={false} />));
}

const fence = (language: string, code: string) => `\`\`\`${language}\n${code}\n\`\`\``;
/** The same text, with its headings some levels lower. Code is left as it is. */
const lower = (text: string, by: number) =>
	text.split(/^(```[\s\S]*?^```)$/m).map((part, i) => (i % 2 ? part : part.replace(/^#+ /gm, (marks) => "#".repeat(by) + marks))).join("");

export const API = reference.replace("(LICENSE)", `(${SITE}${LICENSE.path})`);

/** What the library's reference says about the components a piece of code imports. */
function propsOf(id: string) {
	const [, names = ""] = /import \{([^}]*)\} from "refract-ui"/.exec(codeOf(id).text) ?? [];
	const used = new Set(names.split(",").map((name) => name.trim()));
	return API.split(/\n{2,}/).filter((part) => part.startsWith("**") && [...part.matchAll(/\*\*(\w+)\*\*/g)].some(([, name]) => used.has(name!)));
}

function component(entry: DemoEntry) {
	const props = propsOf(entry.id);
	return `${[
		`# ${headingOf(entry)}`,
		entry.description,
		"## Add it",
		fence("sh", addCommand(entry.id)),
		`This writes the code below to \`components/glass/${entry.id}.tsx\` and installs the library. New to Refract UI? Do the [setup](${SITE}${markdownPath(DOCS.installation.path)}) once.`,
		"## Code",
		fence("tsx", codeOf(entry.id).text),
		...(props.length ? ["## Props", ...props, `An ellipsis stands for the controlled and uncontrolled forms of a value. [The whole reference](${SITE}/api.md) explains them.`] : []),
	].join("\n\n")}\n`;
}

/** Every component with a line about it, by group. */
export const componentList = () =>
	DEMOS.map(({ title, items }) =>
		[`## ${title}`, "", ...items.map((item) => `- [${item.title}](${SITE}${markdownPath(componentPath(item.id))}): ${item.description} Add it with \`${addCommand(item.id)}\``)].join("\n"),
	).join("\n\n");

/** What has to be there once before any component, for who sets it up without looking at the site. */
export const setup = () => `Add a component with the shadcn CLI. It writes an example to \`components/glass\` and installs the library, which is imported from \`refract-ui\`. Don't install \`refract-ui\` from npm: that name belongs to another project there.

The CLI needs a \`components.json\`, and stops to ask without one. Run \`npx shadcn@latest init -d\` first, or go without the CLI: \`npm install ${SITE}/refract-ui-${version}.tgz\`, then copy a component's code from the \`files\` in \`${SITE}/r/<name>\`.

Put the app inside one \`GlassProvider\`, with the picture the glass shall bend:

${fence("tsx", layout.text)}

Add the styles. The examples use Tailwind CSS; the library itself doesn't need it:

${fence("css", styles.text)}`;

export const TERMS = `Free to use in your own, your employer's and your clients' websites and apps, paid ones too. You may not sell Refract UI itself. If you publish a library, kit or template with its code in it, show a credit to Refract UI. The exact terms: ${SITE}${LICENSE.path}`;

/** A page as Markdown, by the address of the page. */
export async function markdownOf(path: string): Promise<string | undefined> {
	if (path in PAGES) return page(path);
	if (path === ALL_PATH) return `# ${ENTRIES.length} Liquid Glass React components\n\n${componentList()}\n`;
	const entry = path.startsWith(`${ALL_PATH}/`) && findEntry(path.slice(ALL_PATH.length + 1));
	return entry ? component(entry) : undefined;
}

/** The docs, the reference and every component's code in one text. */
export const everything = async () =>
	[
		...(await Promise.all([...DOC_LIST, LICENSE].map(async (doc) => `${lower(await page(doc.path), 1).trim()}\n\nSource: ${SITE}${doc.path}`))),
		lower(API, 1).trim(),
		"## Components",
		...ENTRIES.map((entry) => `### ${headingOf(entry)}\n\n${entry.description}\n\nSource: ${SITE}${componentPath(entry.id)}\n\n${fence("sh", addCommand(entry.id))}\n\n${fence("tsx", codeOf(entry.id).text)}`),
	].join("\n\n");

export const text = (body: string, type = "text/plain", headers: HeadersInit = {}) =>
	new Response(body, { headers: { "Content-Type": `${type}; charset=utf-8`, "Access-Control-Allow-Origin": "*", ...headers } });
