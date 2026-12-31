// Tells Bing and the other engines of indexnow.org which pages are new: `npm run indexnow`, after the site is live.
// It sends the pages with the latest day in the sitemap, or all of them with `-- --all`.
import { readdirSync } from "node:fs";

const SITE = "https://refractui.com";
/** The key is public: the engines look for its file on the site. */
const key = readdirSync(new URL("../public/", import.meta.url)).find((name) => /^[\da-f]{32}\.txt$/.test(name)).slice(0, -".txt".length);

const map = await fetch(`${SITE}/sitemap.xml`).then((answer) => (answer.ok ? answer.text() : ""), () => "");
const pages = [...map.matchAll(/<loc>([^<]+)<\/loc>(?:<lastmod>([^<]+))?/g)].map(([, url, day = ""]) => ({ url, day }));
if (!pages.length) {
	console.error(`${SITE} is not live yet, so there is nothing to send.`);
	process.exit(1);
}
const latest = pages.map(({ day }) => day).sort().at(-1);
const urlList = pages.filter(({ day }) => process.argv.includes("--all") || day === latest).map(({ url }) => url);
const answer = await fetch("https://api.indexnow.org/indexnow", {
	method: "POST",
	headers: { "Content-Type": "application/json; charset=utf-8" },
	body: JSON.stringify({ host: new URL(SITE).host, key, urlList }),
});
console.log(`${urlList.length} pages sent, answer ${answer.status}.`);
if (!answer.ok) process.exitCode = 1;
