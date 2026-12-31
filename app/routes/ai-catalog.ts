import { SKILL } from "~/markdown/skill";
import { SITE } from "~/site";

/** What this site has for agents (github.com/Agent-Card/ai-catalog). */
export function loader() {
	const { host } = new URL(SITE);
	const entry = (name: string, type: string, path: string, displayName: string, description: string, /** What someone may ask to find it. */ representativeQueries: string[]) => ({ identifier: `urn:air:${host}:${name}`, type, url: SITE + path, displayName, description, representativeQueries });
	return new Response(
		JSON.stringify({
			specVersion: "0.9",
			host: { displayName: "Refract UI" },
			entries: [
				entry(`${SKILL.name}:skill`, "application/agent-skills+md", SKILL.path, "Refract UI skill", SKILL.description, ["Add Liquid Glass components to a React app", "Set up Refract UI in a project"]),
				entry("docs", "text/markdown", "/llms-full.txt", "Refract UI docs", "The docs, the API reference and the code of every component in one file.", ["Refract UI component props", "How do I change the colors of a Liquid Glass component?"]),
				entry("registry", "application/json", "/r/registry.json", "Refract UI registry", "The components as the shadcn CLI reads them.", ["shadcn registry with Liquid Glass components", "Install a glass button with shadcn"]),
			],
		}),
		{ headers: { "Content-Type": "application/ai-catalog+json", "Access-Control-Allow-Origin": "*" } },
	);
}
