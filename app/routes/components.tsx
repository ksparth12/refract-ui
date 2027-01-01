import { useState } from "react";
import { Link } from "react-router";
import { SearchField } from "refract-ui";
import { PageTools } from "~/components/app-shell";
import { GlassHint } from "~/components/glass-hint";
import { ArrowIcon } from "~/components/icons";
import { SponsorLine } from "~/components/sponsor-icons";
import { Stage } from "~/docs/parts";
import { ALL_PATH, DEMOS, ENTRIES, componentPath, type DemoEntry } from "~/previews";
import { useLook } from "~/routes/shell";
import { loadScene } from "~/scenes";
import { structuredData } from "~/schema";
import { SITE, pageMeta, sharePath } from "~/site";

const ABOUT = `Browse ${ENTRIES.length} free Liquid Glass components for React: button, card, navbar, slider, dropdown, modal. Each with a live demo, its code and one install command.`;

export const meta = () => [
	...pageMeta({
		title: `${ENTRIES.length} Free Liquid Glass React Components`,
		description: ABOUT,
		path: ALL_PATH,
		image: { src: sharePath("components"), alt: `${ENTRIES.length} Liquid Glass UI components for React, some of them on photos` },
	}),
	structuredData({
		type: "CollectionPage",
		path: ALL_PATH,
		name: `${ENTRIES.length} Liquid Glass React components`,
		description: ABOUT,
		image: sharePath("components"),
		trail: [["Components", ALL_PATH]],
		about: {
			"@type": "ItemList",
			"@id": `${SITE}${ALL_PATH}#list`,
			name: "Refract UI components",
			numberOfItems: ENTRIES.length,
			itemListElement: ENTRIES.map(({ id, title }, i) => ({ "@type": "ListItem", position: i + 1, name: title, url: SITE + componentPath(id) })),
		},
	}),
];

/** Words that find a few of them, for who has none in mind. */
const IDEAS = ["Menu", "Date", "Input", "Panel", "List"];

/** The component as a still picture, open where it opens. Cut out of its picture for shared links. */
const Still = ({ id }: { id: string }) => (
	<div className="relative aspect-[570/530] overflow-hidden rounded-[20px]">
		<div className="glide absolute inset-0 transition-[scale] duration-500 group-hover:scale-[1.035] motion-reduce:transition-none">
			<img src={`/share/${id}.jpg`} alt="" loading="lazy" draggable={false} className="absolute max-w-none" style={{ width: `${120000 / 570}%`, left: `${-45900 / 570}%`, top: `${-5000 / 530}%` }} />
		</div>
	</div>
);

const Item = ({ entry: { id, title, description, scene } }: { entry: DemoEntry }) => (
	<li>
		<Link prefetch="intent" to={componentPath(id)} onPointerEnter={() => loadScene(scene)} className="group focus-ring block rounded-[20px]">
			<Still id={id} />
			<h3 className="flex items-center justify-between gap-2 px-1.5 pt-3 text-[16px]/6 font-semibold tracking-tight">
				{title}
				<ArrowIcon className="glide shrink-0 text-muted transition-[translate,color] group-hover:translate-x-0.5 group-hover:text-ink motion-reduce:transition-none" />
			</h3>
			<p className="px-1.5 pt-0.5 text-[13px]/[18px] text-pretty text-muted">{description.split(". ")[0]!.replace(/\.$/, "")}.</p>
		</Link>
	</li>
);

export default function Components() {
	const { look } = useLook();
	const [find, setFind] = useState("");
	const words = find.toLowerCase().split(/\s+/).filter(Boolean);
	const groups = DEMOS.map(({ title, items }) => ({
		title,
		items: items.filter((item) => words.every((word) => `${title} ${item.title} ${item.name} ${item.description}`.toLowerCase().includes(word))),
	})).filter(({ items }) => items.length);
	const count = groups.reduce((sum, { items }) => sum + items.length, 0);

	return (
		<main className="mx-auto w-full max-w-[1360px] pb-16">
			<div className="flex items-center justify-between py-4 pl-1 max-lg:hidden">
				<p className="text-[15px] font-medium text-muted">Components</p>
				<PageTools />
			</div>
			<div className="[&>div]:rounded-[28px]">
				<Stage scene="ridges" first material={look.material} className="h-[460px]">
					{/* On a phone the hint needs the room below. */}
					<div className="grid h-full content-center justify-items-center gap-8 p-5 text-center max-sm:pb-24">
						<h1 className="text-[clamp(40px,5.6vw,76px)]/[0.98] font-semibold tracking-[-0.045em] text-balance text-white [text-shadow:0_2px_30px_rgb(10_20_50/0.45)]">Liquid Glass React components</h1>
						<SearchField className="w-full max-w-lg" aria-label="Find a component" placeholder="What are you building?" value={find} onValueChange={setFind} />
						<div className="flex flex-wrap justify-center gap-2">
							{IDEAS.map((word) => (
								<button key={word} type="button" onClick={() => setFind(word)} className="focus-ring h-8 rounded-full bg-black/30 px-3.5 text-[14px] font-medium text-white transition-colors hover:bg-black/45">{word}</button>
							))}
						</div>
					</div>
					<GlassHint />
				</Stage>
			</div>
			<SponsorLine className="pt-5" />
			<p role="status" className="sr-only">{words.length ? `${count} of ${ENTRIES.length} components` : ""}</p>
			{groups.map(({ title, items }) => (
				<section key={title} aria-label={title} className="pt-14">
					<h2 className="px-1 pb-5 text-[24px]/8 font-semibold tracking-[-0.02em]">{title}</h2>
					<ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-4 xl:grid-cols-5">
						{items.map((entry) => <Item key={entry.id} entry={entry} />)}
					</ul>
				</section>
			))}
			{!count && (
				<div className="grid justify-items-start gap-2 px-1 pt-14">
					<p className="text-[20px] font-semibold tracking-tight">Nothing called “{find.trim()}”</p>
					<button type="button" onClick={() => setFind("")} className="focus-ring rounded-md text-[15px] font-medium text-muted underline underline-offset-4 transition-colors hover:text-ink">Show all {ENTRIES.length}</button>
				</div>
			)}
		</main>
	);
}
