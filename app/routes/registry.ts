import { data } from "react-router";
import { LICENSE } from "~/docs";
import { ENTRIES, findEntry, headingOf, type DemoEntry } from "~/previews";
import { codeOf } from "~/previews/code";
import layout from "~/setup/layout.tsx?code";
import styles from "~/setup/styles.css?code";
import { SITE } from "~/site";
import { version } from "../../packages/refract-ui/package.json";
import type { Route } from "./+types/registry";

const DOCS = `Add the library's styles to your CSS:

${styles.text}

Then put one <GlassProvider> around your app, with the picture the glass shall bend:

${layout.text}

Refract UI is free to use, but not to resell. The license: ${SITE}${LICENSE.path}`;

const usesIcons = (id: string) => codeOf(id).text.includes('"lucide-react"');

const describe = (entry: DemoEntry, origin: string) => {
	const path = `components/glass/${entry.id}.tsx`;
	return {
		name: entry.id,
		type: "registry:component",
		title: headingOf(entry),
		description: entry.description,
		// The library comes from this site, not npm, where its name is another project's.
		dependencies: [`${origin}/refract-ui-${version}.tgz`, ...(usesIcons(entry.id) ? ["lucide-react"] : [])],
		files: [{ path, target: path, type: "registry:component" }],
	};
};

/** The components as the shadcn CLI reads them: `/r/button` for one, `/r/registry` for the list. */
export function loader({ params, request }: Route.LoaderArgs) {
	const { origin } = new URL(request.url);
	const id = params.file.replace(/\.json$/, "");
	const headers = { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=300" };
	if (id === "registry") {
		return Response.json(
			{
				$schema: "https://ui.shadcn.com/schema/registry.json",
				name: "refract-ui",
				homepage: SITE,
				items: ENTRIES.map((entry) => describe(entry, origin)),
			},
			{ headers },
		);
	}
	const entry = findEntry(id);
	if (!entry) throw data(null, { status: 404 });
	const item = describe(entry, origin);
	return Response.json(
		{
			$schema: "https://ui.shadcn.com/schema/registry-item.json",
			...item,
			// The CLI takes "use client" out again where a project has no server components.
			files: item.files.map((file) => ({ ...file, content: `"use client";\n\n${codeOf(id).text}\n` })),
			docs: DOCS,
		},
		{ headers },
	);
}
