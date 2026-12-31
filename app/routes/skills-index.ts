import { SKILL, skill } from "~/markdown/skill";

/** Where agents look for a site's skills (github.com/cloudflare/agent-skills-discovery-rfc). */
export async function loader() {
	const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(skill()));
	const digest = `sha256:${[...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, "0")).join("")}`;
	const { name, description, path: url } = SKILL;
	return Response.json(
		{ $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json", skills: [{ name, type: "skill-md", description, url, digest }] },
		{ headers: { "Access-Control-Allow-Origin": "*" } },
	);
}
