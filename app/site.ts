import dates from "./dates.json";

export const SITE = "https://refractui.com";

/** The day the text of a page last changed. `npm run seo` keeps them. */
export const changedOn = (path: string) => (dates as Record<string, { day: string }>)[path]?.day;

/** Where a page is as Markdown. */
export const markdownPath = (path: string) => (path === "/" ? "/index.md" : `${path}.md`);

/** The picture of a component for shared links. */
export const sharePath = (id: string) => `/share/${id}.jpg`;

/** Where the code is. */
export const REPO = { url: "https://github.com/ksparth12/refract-ui" };

/** The owner on X. */
export const PROFILE = { url: "https://x.com/ksparth12", name: "@ksparth12" };

export const COFFEE = "https://buymeacoffee.com/ksparth12";

/** Where people can write to. */
export const EMAIL = "hello@refractui.com";

/** What each package manager runs a package with. */
export const RUNNERS = {
	npm: "npx",
	pnpm: "pnpm dlx",
	yarn: "yarn dlx",
	bun: "bunx --bun",
};
/** What each adds a package with. */
export const ADDERS = {
	npm: "npm install",
	pnpm: "pnpm add",
	yarn: "yarn add",
	bun: "bun add",
};
export type PackageManager = keyof typeof RUNNERS;

/** A component's short name, to show in place of the whole command. */
export const shortName = (id: string) => `@refract/${id}`;

/** Adds a component, and the library with it, to a project. */
export const addCommand = (id: string, manager: PackageManager = "npm") =>
	`${RUNNERS[manager]} shadcn@latest add ${SITE}/r/${id}`;

export const PREVIEW = { src: "/preview.jpg", alt: "Refract UI, Liquid Glass UI components for React, beside a large letter R made of glass" };

/** What search engines and shared links show. */
export function pageMeta({ title, description, path, image = PREVIEW }: { title: string; description: string; path: string; /** 1200 by 630. `npm run share` makes them. */ image?: { src: string; alt: string } }) {
	const name = `${title} | Refract UI`;
	const url = SITE + path;
	return [
		{ title: name },
		{ name: "description", content: description },
		// Long texts and large pictures may be shown.
		{ name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
		{ name: "author", content: "Parth Sharma" },
		{ tagName: "link", rel: "canonical", href: url },
		{ tagName: "link", rel: "alternate", type: "text/markdown", href: SITE + markdownPath(path) },
		{ property: "og:title", content: name },
		{ property: "og:description", content: description },
		{ property: "og:url", content: url },
		{ property: "og:type", content: "website" },
		{ property: "og:site_name", content: "Refract UI" },
		{ property: "og:locale", content: "en_US" },
		{ property: "og:image", content: SITE + image.src },
		{ property: "og:image:type", content: "image/jpeg" },
		{ property: "og:image:width", content: "1200" },
		{ property: "og:image:height", content: "630" },
		{ property: "og:image:alt", content: image.alt },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:image:alt", content: image.alt },
	];
}

/** For an address without a page. */
export const NOT_FOUND = [{ title: "Page not found | Refract UI" }, { name: "robots", content: "noindex" }];
