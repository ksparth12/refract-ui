import { useState } from "react";
import { Link } from "react-router";
import { Card, Segment, SegmentedControl, Slider, Switch } from "refract-ui";
import { Logo } from "~/components/app-shell";
import { ArrowIcon } from "~/components/icons";
import { SiteFooter } from "~/components/site-footer";
import { Support } from "~/components/support";
import { ThemeToggle, useDark } from "~/components/theme";
import { DOCS } from "~/docs";
import Apart from "~/home/apart";
import Cut from "~/home/cut";
import Dial from "~/home/dial";
import Drops from "~/home/drops";
import Names from "~/home/names";
import { COLUMN, Part } from "~/home/part";
import Sponsors from "~/home/sponsors";
import Unseen from "~/home/unseen";
import Windows from "~/home/windows";
import { DemoStage, Stage } from "~/docs/parts";
import { ALL_PATH, ENTRIES, componentPath, findEntry } from "~/previews";
import { loadScene, type SceneId } from "~/scenes";
import { library, structuredData } from "~/schema";
import { pageMeta } from "~/site";

const ABOUT = `${ENTRIES.length} free Liquid Glass UI components for React that bend what is behind them, as in iOS 26. Buttons, menus, sliders and more, added with one shadcn command.`;

export const meta = () => [
	...pageMeta({ title: "Liquid Glass UI Component Library for React", description: ABOUT, path: "/" }),
	structuredData({ path: "/", name: "Refract UI", description: ABOUT, about: library(ABOUT) }),
];

/** A live component, and the way to its page. */
function Piece({ id, scene, className = "", height }: { id: string; scene?: SceneId; className?: string; height: string }) {
	const entry = findEntry(id)!;
	return (
		<div className={className}>
			<DemoStage id={id} scene={scene} className={height} />
			<Link prefetch="intent" to={componentPath(id)} onPointerEnter={() => loadScene(entry.scene)} className="group focus-ring mt-2.5 flex w-max items-center gap-1.5 rounded-md px-1 text-[15px] font-medium">
				{entry.title}
				<ArrowIcon className="glide text-muted transition-[translate,color] group-hover:translate-x-0.5 group-hover:text-ink motion-reduce:transition-none" />
			</Link>
		</div>
	);
}

/** The controls on the glass change the glass they are made of. */
function Itself() {
	const page = useDark() ? "dark" : "light";
	const [kind, setKind] = useState<string | null>("regular");
	const [picked, setPicked] = useState<string | null>(null);
	const theme = picked ?? page;
	return (
		<Stage scene="stairs" material={kind as "regular" | "clear"} theme={theme as "light" | "dark"} className="h-[520px]">
			<div className="grid h-full place-items-center p-5">
				<Card className="w-full max-w-sm" heading="This card" description="Change it from the inside">
					<div className="grid gap-5">
						<SegmentedControl label="Glass" value={kind} onValueChange={setKind}>
							<Segment value="regular">Regular</Segment>
							<Segment value="clear">Clear</Segment>
						</SegmentedControl>
						<Switch checked={theme === "dark"} onCheckedChange={(dark) => setPicked(dark ? "dark" : "light")}>Dark mode</Switch>
						<Slider label="Hold and drag me" defaultValue={40} />
					</div>
				</Card>
			</div>
		</Stage>
	);
}

const textLink = "focus-ring rounded-md text-[14px] font-medium text-muted transition-colors hover:text-ink";

export default function Home() {
	return (
		<div className="overflow-x-clip text-ink">
			<header className={`${COLUMN} flex h-[72px] items-center gap-3 sm:gap-7`}>
				<Logo />
				<nav aria-label="Main" className="ml-auto flex items-center gap-5 sm:gap-6">
					<Link prefetch="intent" to={DOCS.introduction.path} className={`${textLink} max-[374px]:hidden`}>Docs</Link>
					<Link prefetch="intent" to={ALL_PATH} className={`${textLink} max-sm:hidden`}>Components</Link>
				</nav>
				<Support />
				<ThemeToggle />
			</header>
			<main>
				<Cut />
				<Drops />
				<Apart />
				<Windows />
				<Unseen />

				<Part title="Try the components live" about="These are not pictures. Open the player, pick a date, pull up the sheet. The glass follows your hand.">
					<div className="grid grid-cols-[minmax(0,1fr)] gap-x-4 gap-y-8 md:grid-cols-6">
						<Piece id="expanding-panel" height="h-[520px]" className="md:col-span-3 lg:col-span-2" />
						<Piece id="date-picker" height="h-[590px] md:h-[520px]" className="md:col-span-3 lg:col-span-4" />
						<Piece id="bottom-sheet" height="h-[460px]" className="md:col-span-3 lg:col-span-2" />
						<Piece id="segmented-control" height="h-[460px]" className="md:col-span-3 lg:col-span-2" />
						<Piece id="toast" height="h-[460px]" className="md:col-span-6 lg:col-span-2" />
					</div>
				</Part>

				<Dial />

				<Part title="Regular or clear glass, light and dark" about="Regular is frosted and easy to read on any photo. Clear is nearly see-through. Both follow your page into dark mode.">
					<Itself />
				</Part>

				<Names />

				<Sponsors />
			</main>
			<SiteFooter />
		</div>
	);
}
