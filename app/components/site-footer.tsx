import type { ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { DOCS, DOC_LIST, LICENSE } from "~/docs";
import { COLUMN } from "~/home/part";
import { Waterline } from "~/home/waterline";
import { ALL_PATH, ENTRIES, componentPath, findEntry } from "~/previews";
import { loadScene } from "~/scenes";
import { EMAIL } from "~/site";
import { SPONSORS_PATH } from "~/sponsors";
import { ArrowIcon } from "./icons";
import { Support } from "./support";

/** The ones most apps start with. */
const FIRST = ["button", "tab-bar", "switch", "dropdown-menu", "dialog", "date-picker"].map((id) => findEntry(id)!);

const link = "focus-ring rounded-md text-[15px]/6 text-soft transition-colors hover:text-ink";

const Group = ({ title, className, children }: { title: string; className?: string; children: ReactNode }) => (
	<nav aria-label={title} className={className}>
		<h2 className="pb-3 text-[14px]/6 font-semibold">{title}</h2>
		<ul className="grid justify-items-start gap-2">{children}</ul>
	</nav>
);

/** The end of a page: where to go, and the name standing in water. */
export function SiteFooter({ framed }: { /** Beside the sidebar, where the column starts closer to it. */ framed?: boolean }) {
	const column = framed ? "mx-auto w-full max-w-[1384px] px-4 lg:pl-2" : COLUMN;
	const next = useLocation().pathname === ALL_PATH ? { to: DOCS.installation.path, title: "Install Refract UI" } : { to: ALL_PATH, title: "Browse components" };
	return (
		<footer className="pt-24 sm:pt-32">
			<div className={`${column} flex flex-wrap justify-between gap-x-10 gap-y-12`}>
				<div className="flex flex-col items-start justify-between gap-8 px-1">
					<div>
						<p className="text-[clamp(32px,3.6vw,52px)]/[1.02] font-semibold tracking-[-0.035em] text-balance">Go on, make waves.</p>
						<p className="max-w-[340px] pt-4 text-[15px]/6 text-pretty text-muted">A Liquid Glass UI library for React. Free to use in your own work and at your job.</p>
					</div>
					<Link prefetch="intent" to={next.to} className="group focus-ring glide flex h-12 items-center gap-2 rounded-2xl bg-ink px-5 text-[15px] font-medium text-floor transition-[scale,opacity] hover:opacity-90 active:scale-[0.98]">
						{next.title}
						<ArrowIcon className="glide transition-[translate] group-hover:translate-x-0.5 motion-reduce:transition-none" />
					</Link>
				</div>
				<div className="grid grid-cols-2 grid-rows-[auto_1fr] gap-x-10 gap-y-10 px-1 sm:grid-cols-3 sm:grid-rows-none sm:gap-x-16 lg:gap-x-20">
					<Group title="Getting started">
						{DOC_LIST.map((doc) => <li key={doc.path}><Link prefetch="intent" to={doc.path} className={link}>{doc.title}</Link></li>)}
					</Group>
					<Group title="Components" className="max-sm:row-span-2">
						{FIRST.map((entry) => (
							<li key={entry.id}><Link prefetch="intent" to={componentPath(entry.id)} onPointerEnter={() => loadScene(entry.scene)} className={link}>{entry.title}</Link></li>
						))}
						<li><Link prefetch="intent" to={ALL_PATH} className={link}>All {ENTRIES.length}</Link></li>
					</Group>
					<Group title="More">
						<li><a href="/llms.txt" className={link}>For AI tools</a></li>
						<li><Link prefetch="intent" to={LICENSE.path} className={link}>License</Link></li>
						<li><Link prefetch="intent" to={SPONSORS_PATH} className={link}>Sponsors</Link></li>
					</Group>
				</div>
			</div>
			<div className={`${column} pt-14`}>
				<div className="flex min-h-9 flex-wrap items-center justify-between gap-x-8 gap-y-4 px-1 text-[14px]/6 text-muted">
					<div className="flex flex-wrap gap-x-6 gap-y-1">
						<p>© 2026 Parth Sharma</p>
						<a href={`mailto:${EMAIL}`} className="focus-ring rounded-md text-soft transition-colors hover:text-ink">{EMAIL}</a>
					</div>
					<Support words />
				</div>
			</div>
			<Waterline />
		</footer>
	);
}
