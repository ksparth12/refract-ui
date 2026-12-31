import { SITE } from "~/site";

/** Crawlers that collect for training. The ones that search and answer for the same companies have other names, and may read everything. */
const TRAINING = ["GPTBot", "ClaudeBot", "anthropic-ai", "Google-Extended", "Applebot-Extended", "meta-externalagent", "CCBot", "Bytespider", "cohere-training-data-crawler"];

/** Search engines and AI tools may read the site for their answers, but not train on it (contentsignals.org). */
export const loader = () =>
	new Response(
		`User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

${TRAINING.map((name) => `User-agent: ${name}`).join("\n")}
Content-Signal: search=yes, ai-input=yes, ai-train=no
Disallow: /

Sitemap: ${SITE}/sitemap.xml
`,
		{ headers: { "Content-Type": "text/plain; charset=utf-8" } },
	);
