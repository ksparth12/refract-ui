import { Compass, House, User } from "lucide-react";
import { useId, useState, type CSSProperties } from "react";
import { Button, Card, Slider, Switch, TabBar, TabBarItem } from "refract-ui";
import { CopyMark, useCopy } from "~/components/copy-button";
import { Stage } from "./parts";

interface Value {
	name: string;
	/** Left out for the library's own. */
	css?: string;
	/** For dark mode, if it needs another one. */
	dark?: string;
	/** Shown as a dot. Words and corners have none. */
	dot?: string;
}
interface SettingEntry {
	property: string;
	title: string;
	/** Where it is seen. */
	about: string;
	values: Value[];
	/** The one that is tried first, so that its part can be seen changing. */
	first: number;
}

const fill = (name: string, css: string): Value => ({ name, css, dot: css });
const words = (name: string, light: string, dark: string): Value => ({ name, css: light, dark, dot: `light-dark(${light}, ${dark})` });

const GREEN = words("Green", "#0b4d2a", "#9be8bb");
const VIOLET = words("Violet", "#43249a", "#cdbcff");
const RUST = words("Rust", "#7a2e05", "#ffc4a3");

const SETTINGS: SettingEntry[] = [
	{
		property: "--vitre-accent-fill",
		title: "Main color",
		about: "Main buttons, sliders, checks and progress",
		values: [{ name: "Blue", dot: "#0068d6" }, fill("Green", "#1c7a45"), fill("Violet", "#6a45c9"), fill("Rust", "#b04a12")],
		first: 1,
	},
	{
		property: "--vitre-on-accent",
		title: "Text on the main color",
		about: "Words and icons on main buttons",
		values: [{ name: "White", dot: "#fff" }, fill("Cream", "#ffefc2"), fill("Ice", "#dcefff")],
		first: 1,
	},
	{
		property: "--vitre-accent",
		title: "Chosen",
		about: "Words and icons of what is chosen, such as a tab",
		values: [{ name: "Blue", dot: "light-dark(#0046ad, #6cc4ff)" }, GREEN, VIOLET, RUST],
		first: 2,
	},
	{
		property: "--vitre-switch-on",
		title: "Switch",
		about: "A switch that is on",
		values: [{ name: "Green", dot: "#34c65a" }, fill("Blue", "#0068d6"), fill("Violet", "#6a45c9"), fill("Rust", "#b04a12")],
		first: 1,
	},
	{
		property: "--vitre-danger",
		title: "Risky words",
		about: "Words of a button that deletes something",
		values: [{ name: "Red", dot: "light-dark(#960820, #ffb8b8)" }, words("Plum", "#7a1060", "#ffb3e6"), RUST],
		first: 1,
	},
	{
		property: "--vitre-danger-fill",
		title: "Risky button",
		about: "The filled button for the same",
		values: [{ name: "Red", dot: "#c8102e" }, fill("Plum", "#8f1a72"), fill("Rust", "#b04a12")],
		first: 1,
	},
	{
		property: "--vitre-ink",
		title: "Text",
		about: "Titles and labels on the glass",
		values: [{ name: "Black and white", dot: "light-dark(#1c1c1c, #f5f5f5)" }, words("Navy", "#0b1f4d", "#dbe6ff"), words("Coffee", "#3b1d0a", "#ffe9d6")],
		first: 1,
	},
	{
		property: "--vitre-radius",
		title: "Corners",
		about: "Cards and panels",
		values: [{ name: "Round" }, { name: "Tight", css: "14px" }, { name: "Rounder", css: "44px" }],
		first: 1,
	},
	{
		property: "--vitre-font",
		title: "Font",
		about: "All text except large display text",
		values: [{ name: "System" }, { name: "Serif", css: "Georgia, serif" }, { name: "Mono", css: "ui-monospace, monospace" }],
		first: 1,
	},
];

/** One card with every part that can be changed. */
function Parts() {
	const [page, setPage] = useState<string | null>("home");
	return (
		<div className="flex h-full flex-col items-center justify-between gap-3 p-4 sm:p-5">
			<div className="grid w-full flex-1 place-items-center">
				<Card
					className="w-full max-w-[320px]"
					heading="Holiday photos"
					actions={<><Button variant="prominent">Share</Button><Button tone="danger">Delete</Button><Button variant="prominent" tone="danger">Empty</Button></>}
				>
					<div className="grid gap-3 sm:gap-5">
						<Slider label="Size" defaultValue={60} />
						<Switch defaultChecked>Back up</Switch>
					</div>
				</Card>
			</div>
			<TabBar label="Example" value={page} onValueChange={setPage}>
				<TabBarItem value="home" icon={<House />}>Home</TabBarItem>
				<TabBarItem value="near" icon={<Compass />}>Near</TabBarItem>
				<TabBarItem value="you" icon={<User />}>You</TabBarItem>
			</TabBar>
		</div>
	);
}

/** The lines for the CSS file. All of them copy together. */
function Lines({ set }: { set: [name: string, value?: string][] }) {
	const text = set.map(([name, value]) => (value ? `${name}: ${value};` : name)).join("\n");
	const { copied, copy } = useCopy(text);
	return (
		<button type="button" onClick={copy} aria-label={copied ? "Copied" : `Copy ${text}`} className="sheet focus-ring group flex w-full items-center gap-3 rounded-xl py-2 pr-3 pl-3.5 text-left font-mono text-[12.5px]/5">
			<span className="min-w-0 flex-1 break-words">
				{set.map(([name, value]) => (
					<span key={name} className="block">
						<span style={{ color: "var(--code-attribute)" }}>{name}</span>
						{value && <><span style={{ color: "var(--code-quiet)" }}>: </span><span style={{ color: "var(--code-string)" }}>{value}</span><span style={{ color: "var(--code-quiet)" }}>;</span></>}
					</span>
				))}
			</span>
			<span className="grid shrink-0 text-muted transition-colors group-hover:text-ink"><CopyMark copied={copied} /></span>
		</button>
	);
}

/** What can be changed, each with a few values to try on a live example. */
export function Settings() {
	const id = useId();
	const [open, setOpen] = useState(0);
	const [picked, setPicked] = useState(SETTINGS[0]!.first);
	const { property, values } = SETTINGS[open]!;
	const { css, dark } = values[picked]!;
	const set: [string, string?][] = [[property, css], ...(dark ? [[`${property}-dark`, dark] as [string, string]] : [])];
	return (
		<div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
			<div className="sticky top-3 z-20 rounded-2xl bg-floor lg:order-2">
				<Stage scene="facade" className="h-[390px] lg:h-[560px]" style={css ? (Object.fromEntries(set) as CSSProperties) : undefined}>
					<Parts />
				</Stage>
			</div>
			<ul className="grid gap-0.5">
				{SETTINGS.map((setting, i) => {
					const current = i === open;
					return (
						<li key={setting.property} className={`rounded-2xl ${current ? "well" : ""}`}>
							<button
								type="button"
								aria-expanded={current}
								aria-controls={`${id}-${i}`}
								onClick={() => {
									setOpen(i);
									setPicked(setting.first);
								}}
								className={`focus-ring glide flex w-full items-center gap-3 rounded-2xl px-3.5 py-2 text-left transition-colors ${current ? "" : "hover:bg-hover"}`}
							>
								<span className="min-w-0 flex-1">
									<span className="block text-[15px]/6 font-medium">{setting.title}</span>
									<span className="block text-[13px]/5 text-muted">{setting.about}</span>
								</span>
								{!current && (setting.values[0]!.dot ? <Dot color={setting.values[0]!.dot} /> : <span className="text-[13px] text-muted">{setting.values[0]!.name}</span>)}
							</button>
							<div id={`${id}-${i}`} hidden={!current} className="px-3.5 pt-1 pb-3.5">
								{current && (
									<div className="grid gap-3">
										<div role="group" aria-label={setting.title} className="flex flex-wrap gap-1.5">
											{setting.values.map((value, j) => (
												<button
													key={value.name}
													type="button"
													aria-pressed={j === picked}
													onClick={() => setPicked(j)}
													className={`focus-ring glide flex h-8 items-center gap-2 rounded-xl px-3 text-[13px] font-medium transition-[color,scale] active:scale-[0.97] ${j === picked ? "raised text-ink" : "text-muted hover:text-ink"}`}
												>
													{value.dot && <Dot color={value.dot} />}
													{value.name}
												</button>
											))}
										</div>
										<Lines set={set} />
									</div>
								)}
							</div>
						</li>
					);
				})}
			</ul>
		</div>
	);
}

const Dot = ({ color }: { color: string }) => <span aria-hidden="true" className="size-3.5 shrink-0 rounded-full border border-black/20 forced-color-adjust-none bg-clip-border dark:border-white/25" style={{ background: color }} />;
