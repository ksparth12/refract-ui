import { API, markdownOf, text } from "~/markdown";
import { SITE } from "~/site";
import type { Route } from "./+types/markdown";

/** Every page as Markdown. The Worker sends `/docs.md`, and `/docs` for who asks for Markdown, here. */
export async function loader({ params }: Route.LoaderArgs) {
	const path = `/${params["*"]}`;
	if (path === "/api") return text(API, "text/markdown");
	const body = await markdownOf(path);
	// The page is the one to show in a search, not its copy.
	if (body) return text(body, "text/markdown", { Link: `<${SITE}${path}>; rel="canonical"` });
	return new Response(`# Page not found\n\nAll pages: ${SITE}/llms.txt\n`, { status: 404, headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
