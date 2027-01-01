import { index, layout, route, type RouteConfig } from "@react-router/dev/routes";

export default [
	route("r/:file", "routes/registry.ts"),
	route("sitemap.xml", "routes/sitemap.ts"),
	route("robots.txt", "routes/robots.ts"),
	route("llms.txt", "routes/llms.ts"),
	route("llms-full.txt", "routes/llms-full.ts"),
	route("md/*", "routes/markdown.ts"),
	route(".well-known/ai-catalog.json", "routes/ai-catalog.ts"),
	route(".well-known/agent-skills/index.json", "routes/skills-index.ts"),
	route(".well-known/agent-skills/refract-ui/SKILL.md", "routes/skill.ts"),
	index("routes/home.tsx"),
	// The pictures for shared links, to be taken by `npm run share`.
	...(process.env.NODE_ENV === "development" ? [route("share/:id", "routes/share-card.tsx")] : []),
	layout("routes/shell.tsx", [
		route("docs", "routes/docs/introduction.tsx"),
		route("docs/installation", "routes/docs/installation.tsx"),
		route("docs/liquid-glass-effect", "routes/docs/glass.tsx"),
		route("docs/styling", "routes/docs/styling.tsx"),
		route("docs/license", "routes/docs/license.tsx"),
		route("sponsors", "routes/sponsors.tsx"),
		route("components", "routes/components.tsx"),
		route("components/:id", "routes/component.tsx"),
	]),
	route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
