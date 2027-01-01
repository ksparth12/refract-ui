import { DOC_LIST, LICENSE } from "~/docs";
import { ALL_PATH, ENTRIES, componentPath } from "~/previews";
import { SITE, changedOn, sharePath } from "~/site";
import { SPONSORS_PATH } from "~/sponsors";

/** Every page a search engine shall know, with its picture and the day its text last changed. */
export function loader() {
	const pages: [path: string, image: string][] = [
		["/", "/preview.jpg"],
		...DOC_LIST.map((doc): [string, string] => [doc.path, "/preview.jpg"]),
		[ALL_PATH, sharePath("components")],
		...ENTRIES.map(({ id }): [string, string] => [componentPath(id), sharePath(id)]),
		[LICENSE.path, "/preview.jpg"],
		[SPONSORS_PATH, "/preview.jpg"],
	];
	const urls = pages.map(([path, image]) => {
		const day = changedOn(path);
		return `\t<url><loc>${SITE}${path}</loc>${day ? `<lastmod>${day}</lastmod>` : ""}<image:image><image:loc>${SITE}${image}</image:loc></image:image></url>`;
	});
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`,
		{ headers: { "Content-Type": "application/xml; charset=utf-8" } },
	);
}
