// Takes the pictures for shared links: `npm run share`, or `npm run share -- menu slider` for some of them.
// The site has to be running (`npm run dev`, or SITE=http://localhost:1234). Needs Chrome on a Mac.
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const SITE = process.env.SITE ?? "http://localhost:5000";
const PUBLIC = new URL("../public/", import.meta.url).pathname.replaceAll("%20", " ");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const AT_ONCE = 4;

/** Width of the window. A narrower one shows the component larger. */
const WIDTHS = {
	home: 1200, components: 1200, button: 660, tooltip: 660, "dropdown-menu": 700, checkbox: 900, "floating-action-button": 800, "compare-slider": 900, "command-palette": 900, "drawer": 900, "bottom-sheet": 900,
	"text-input": 900, tabs: 900, card: 900, sidebar: 1000, "search-bar": 1000, "color-picker": 1000, "glass-text": 1060, "date-picker": 1120,
};
/** What is done first, so the picture shows the component open. */
const first = (selector) => ({ selector, press: "left" });
const OPEN = {
	"floating-action-button": first("button"), "otp-input": { ...first(".vitre-code input"), text: "1208" }, "dropdown-menu": first("button"), popover: first("button"), dialog: first("button"), "drawer": first("button"), "bottom-sheet": first("button"), "command-palette": first("button"),
	toast: first("button"), sidebar: first("button"), "date-picker": first("button"), "expanding-panel": first("button"), select: first("[role=combobox], button[aria-haspopup]"), combobox: first("input"),
	"color-picker": { selector: "button", last: true, press: "left" }, "context-menu": { selector: ".vitre-card, button", press: "right" }, tooltip: { selector: "button" }, "hover-card": { selector: "a, button, [tabindex]" },
};

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

async function start(home) {
	const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${home}`, "--use-angle=metal", "--enable-gpu", "about:blank"], { stdio: "ignore" });
	let port;
	for (let i = 0; !port && i < 60; i++) {
		await sleep(200);
		try { port = readFileSync(join(home, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch {}
	}
	const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(({ type }) => type === "page");
	const socket = new WebSocket(page.webSocketDebuggerUrl);
	await new Promise((done) => (socket.onopen = done));
	const waiting = new Map();
	let count = 0;
	socket.onmessage = ({ data }) => {
		const { id, result } = JSON.parse(data);
		waiting.get(id)?.(result);
	};
	const send = (method, params = {}) => new Promise((done) => {
		waiting.set(++count, done);
		socket.send(JSON.stringify({ id: count, method, params }));
	});
	return { send, js: async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }))?.result?.value, stop: () => new Promise((done) => { chrome.once("exit", done); chrome.kill(); }) };
}

async function take({ send, js }, id, folder) {
	const width = WIDTHS[id] ?? 800;
	await send("Emulation.setDeviceMetricsOverride", { width, height: Math.round(width * 0.525), deviceScaleFactor: 2400 / width, mobile: false });
	await send("Page.navigate", { url: `${SITE}/share/${id}` });
	await sleep(2800);
	if (!(await js("!!document.querySelector('#card')"))) throw new Error(`${id}: the page for the picture didn't open`);
	const open = OPEN[id];
	if (open) {
		const at = await js(`(() => { const all = [...document.querySelector("#card .vitre-provider").querySelectorAll(${JSON.stringify(open.selector)})]; const box = all.at(${open.last ? -1 : 0})?.getBoundingClientRect(); return box && { x: box.x + box.width / 2, y: box.y + box.height / 2 }; })()`);
		if (!at) throw new Error(`${id}: found nothing to open`);
		await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...at });
		await sleep(80);
		if (open.press) for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, ...at, button: open.press, clickCount: 1 });
		if (open.text) await send("Input.insertText", { text: open.text });
		await sleep(1500);
	}
	const { data } = await send("Page.captureScreenshot");
	const large = join(folder, `${id}.png`);
	writeFileSync(large, Buffer.from(data, "base64"));
	execFileSync("sips", ["-z", "630", "1200", "-s", "format", "jpeg", "-s", "formatOptions", "86", large, "--out", join(PUBLIC, id === "home" ? "preview.jpg" : `share/${id}.jpg`)], { stdio: "ignore" });
	console.log(id);
}

const list = await fetch(`${SITE}/sitemap.xml`).then((answer) => answer.text(), () => {
	console.error(`Nothing is running at ${SITE}. Start the site with \`npm run dev\` first.`);
	process.exit(1);
});
const all = ["home", "components", ...[...list.matchAll(/\/components\/([\w-]+)</g)].map(([, id]) => id)];
const asked = process.argv.slice(2);
const unknown = asked.filter((id) => !all.includes(id));
if (unknown.length) {
	console.error(`No picture for ${unknown.join(", ")}.`);
	process.exit(1);
}
// The picture of all components says how many there are, so a new one changes it too.
const queue = asked.length ? [...new Set([...asked, ...(asked.some((id) => id !== "home") ? ["components"] : [])])] : all;
mkdirSync(join(PUBLIC, "share"), { recursive: true });
const folder = mkdtempSync(join(tmpdir(), "share-"));
const results = await Promise.allSettled(Array.from({ length: Math.min(AT_ONCE, queue.length) }, async (_, i) => {
	const browser = await start(join(folder, `chrome-${i}`));
	try {
		await browser.send("Page.enable");
		await browser.send("Emulation.setFocusEmulationEnabled", { enabled: true });
		await browser.send("Page.addScriptToEvaluateOnNewDocument", { source: 'localStorage.setItem("refract-theme", "dark")' });
		for (let id; (id = queue.shift()); ) await take(browser, id, folder);
	} finally {
		await browser.stop();
	}
}));
rmSync(folder, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
for (const { reason } of results) if (reason) {
	console.error(reason.message);
	process.exitCode = 1;
}
