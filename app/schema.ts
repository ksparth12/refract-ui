import { version } from "../packages/refract-ui/package.json";
import { COFFEE, PREVIEW, REPO, SITE, changedOn } from "./site";

/** Structured data (schema.org). Each thing has one `@id` on every page, so they add up to one picture. */
type Thing = Record<string, unknown>;

const ids = { site: `${SITE}/#website`, author: `${SITE}/#author`, library: `${SITE}/#library` };
const to = (id: string) => ({ "@id": id });
const license = `${SITE}/docs/license`;

/** The repository, once `REPO` names a real one. */
const repository = new URL(REPO.url).pathname === "/" ? undefined : REPO.url;

const AUTHOR = { "@type": "Person", "@id": ids.author, name: "Parth Sharma", url: SITE, sameAs: [COFFEE, ...(repository ? [new URL(".", repository).href.replace(/\/$/, "")] : [])] };
const WEBSITE = { "@type": "WebSite", "@id": ids.site, name: "Refract UI", url: `${SITE}/`, inLanguage: "en", publisher: to(ids.author) };

interface About {
	path: string;
	name: string;
	description: string;
	image?: string;
}

/** The library as a whole, for the home page. */
export const library = (description: string): Thing => ({
	"@type": "SoftwareApplication",
	"@id": ids.library,
	name: "Refract UI",
	description,
	url: `${SITE}/`,
	image: SITE + PREVIEW.src,
	applicationCategory: "DeveloperApplication",
	operatingSystem: "Any",
	softwareRequirements: "React 19",
	softwareVersion: version,
	downloadUrl: `${SITE}/refract-ui-${version}.tgz`,
	softwareHelp: `${SITE}/docs`,
	license,
	isAccessibleForFree: true,
	offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
	author: to(ids.author),
	...(repository && { sameAs: repository }),
});

/** A page of the docs. */
export const article = ({ path, name, description }: About): Thing => ({
	"@type": "TechArticle",
	"@id": `${SITE}${path}#article`,
	headline: name,
	description,
	url: SITE + path,
	image: SITE + PREVIEW.src,
	inLanguage: "en",
	dateModified: changedOn(path),
	author: to(ids.author),
	publisher: to(ids.author),
	mainEntityOfPage: to(`${SITE}${path}#page`),
});

/** A component with its code. */
export const example = ({ path, name, description, image }: About): Thing => ({
	"@type": "SoftwareSourceCode",
	"@id": `${SITE}${path}#code`,
	name,
	description,
	url: SITE + path,
	image: SITE + image,
	programmingLanguage: "TypeScript",
	runtimePlatform: "React",
	codeSampleType: "full solution",
	license,
	dateModified: changedOn(path),
	author: to(ids.author),
	isPartOf: { "@type": "SoftwareApplication", "@id": ids.library, name: "Refract UI", url: `${SITE}/` },
});

/** A page, the way to it from the home page, and what it is about. */
export function structuredData({ type = "WebPage", path, name, description, image = PREVIEW.src, trail = [], about }: About & { type?: string; trail?: [name: string, path: string][]; about: Thing }) {
	const url = SITE + path;
	const steps: [string, string][] = [["Refract UI", "/"], ...trail];
	return {
		"script:ld+json": {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": type,
					"@id": `${url}#page`,
					url,
					name,
					description,
					inLanguage: "en",
					isPartOf: to(ids.site),
					primaryImageOfPage: { "@type": "ImageObject", url: SITE + image, width: 1200, height: 630 },
					dateModified: changedOn(path),
					mainEntity: to(about["@id"] as string),
					...(trail.length && { breadcrumb: to(`${url}#trail`) }),
				},
				...(trail.length ? [{ "@type": "BreadcrumbList", "@id": `${url}#trail`, itemListElement: steps.map(([step, at], i) => ({ "@type": "ListItem", position: i + 1, name: step, item: SITE + at })) }] : []),
				about,
				WEBSITE,
				AUTHOR,
			],
		},
	};
}
