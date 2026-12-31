import type { SceneId } from "~/scenes";
import { article, structuredData } from "~/schema";
import { pageMeta } from "~/site";

export interface DocEntry {
	path: string;
	/** In the sidebar. */
	title: string;
	/** At the top of the page. */
	heading: string;
	/** Under the heading, in two lines. */
	about: string;
	/** The title in search results, with the words people search for. Up to 49 letters, as the site's name comes behind it. */
	searchTitle: string;
	/** The text in search results: 135 to 160 letters. */
	search: string;
	/** What it is good for, on the way to it. */
	invite: string;
	scene: SceneId;
}

/** The pages under "Getting started", in reading order. */
export const DOCS = {
	introduction: {
		path: "/docs",
		title: "Introduction",
		heading: "Liquid Glass React library",
		about: "Buttons, sliders, menus, sheets and more, made of glass that bends the picture behind it and moves when you touch it.",
		searchTitle: "Liquid Glass React Library, Introduction",
		search: "Refract UI is a Liquid Glass component library for React. See what is in it, how the glass works, and how it differs from glassmorphism. Free to use.",
		invite: "What Refract UI is, and what is in it",
		scene: "coast",
	},
	installation: {
		path: "/docs/installation",
		title: "Installation",
		heading: "Install Liquid Glass for React",
		about: "Add Liquid Glass to Next.js, Vite or any React project with npm, pnpm, Yarn or Bun, in five short steps.",
		searchTitle: "Install Liquid Glass in React, Next.js and Vite",
		search: "Add Liquid Glass to a React, Next.js or Vite project in five steps with the shadcn CLI and npm, pnpm, Yarn or Bun. It works without Tailwind CSS too.",
		invite: "Get the first component into your project in five steps",
		scene: "ridges",
	},
	glass: {
		path: "/docs/liquid-glass-effect",
		title: "Liquid Glass effect",
		heading: "The Liquid Glass effect in React",
		about: "Give the glass a photo to bend, choose between Regular and Clear, and let it follow light and dark mode.",
		searchTitle: "Liquid Glass Effect for React, CSS and WebGL",
		search: "How to get the Liquid Glass effect on a website with React. Choose the photo, regular or clear glass and dark mode, and see what CSS alone can't do.",
		invite: "Choose the photo, the kind of glass, and light or dark",
		scene: "koi",
	},
	styling: {
		path: "/docs/styling",
		title: "Customization",
		heading: "Customize Liquid Glass with CSS",
		about: "Change the colors, corners and fonts of every component. Set them once for the whole app, or for a single piece.",
		searchTitle: "Customize Liquid Glass with CSS and Tailwind",
		search: "Change the colors, corners and fonts of Liquid Glass components with CSS variables or Tailwind CSS classes. Try each value live and copy the code.",
		invite: "Try your own colors, corners and fonts, and copy the code",
		scene: "leaves",
	},
} satisfies Record<string, DocEntry>;

/** Not one of the docs to read in order, so only the footer leads there. */
export const LICENSE: DocEntry = {
	path: "/docs/license",
	title: "License",
	heading: "Free to use, not to resell",
	about: "Build anything you like with Refract UI, for yourself, at your job or for clients. Only the library itself is not yours to sell.",
	searchTitle: "License, Free for Personal and Client Work",
	search: "Refract UI is free for your own, your employer's and your clients' websites and apps, paid ones too. Read what is allowed and the full license text.",
	invite: "What you may do with Refract UI",
	scene: "coast",
};

export const DOC_LIST: DocEntry[] = Object.values(DOCS);

/** What search engines and shared links show, and where the page belongs. */
export const docMeta = (doc: DocEntry) => [
	...pageMeta({ title: doc.searchTitle, description: doc.search, path: doc.path }),
	structuredData({
		path: doc.path,
		name: doc.heading,
		description: doc.search,
		trail: [["Docs", DOCS.introduction.path], ...(doc.path === DOCS.introduction.path ? [] : [[doc.title, doc.path] as [string, string]])],
		about: article({ path: doc.path, name: doc.heading, description: doc.search }),
	}),
];
