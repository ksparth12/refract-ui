import { DOCS } from "~/docs";
import { SITE, markdownPath } from "~/site";
import { TERMS, componentList, setup } from "./index";

export const SKILL = {
	name: "refract-ui",
	description: "Add Liquid Glass components for React to a project with Refract UI: buttons, sliders, menus, sheets and more. Use when someone asks for Liquid Glass, glass or iOS-style UI in React, or works with the refract-ui library.",
	path: "/.well-known/agent-skills/refract-ui/SKILL.md",
};

/** How to use the library, for `npx skills add` and agents that look for skills (agentskills.io). */
export const skill = () => `---
name: ${SKILL.name}
description: "${SKILL.description}"
---

# Refract UI

${setup()}

## More

- [Installation](${SITE}${markdownPath(DOCS.installation.path)}), with what to check when something looks wrong
- [The Liquid Glass effect](${SITE}${markdownPath(DOCS.glass.path)}): the photo, Regular or Clear, light and dark
- [Customization](${SITE}${markdownPath(DOCS.styling.path)}): colors, corners and fonts
- [API reference](${SITE}/api.md): every component and its props

Each component below links to its code and props. Read them before using it.

${componentList()}

## License

${TERMS}
`;
