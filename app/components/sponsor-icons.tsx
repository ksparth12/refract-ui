import type { ReactNode } from "react";
import { Link } from "react-router";
import { GOLD, OPEN, SILVER, SPONSORS_PATH, type Sponsor } from "~/sponsors";
import { ArrowIcon, PlusIcon } from "./icons";
import "./sponsor-icons.css";

/** A sponsor's logo as the icon of an app, as large as `--icon` says. */
export const SponsorIcon = ({ sponsor: { logo, picture, dark, ground }, className = "" }: { sponsor: Sponsor; className?: string }) => (
	<span aria-hidden="true" style={{ background: ground }} className={`app-icon shrink-0 ${picture ? "app-icon-picture" : ground ? "app-icon-color" : dark ? "app-icon-dark" : "app-icon-light"} ${className}`}>{picture ? <img src={picture} alt="" width={528} height={528} loading="lazy" decoding="async" className="size-full" /> : logo}</span>
);

/** The place where the next icon goes. */
export const SponsorSlot = ({ className = "" }: { className?: string }) => <span aria-hidden="true" className={`app-icon app-icon-slot shrink-0 ${className}`}><PlusIcon width="100%" height="100%" strokeWidth={1.5} /></span>;

/** Where the prices are. */
const PLANS_PATH = `${SPONSORS_PATH}#plans`;

/** Search engines want to know that a link is a sponsor's. */
const away = { target: "_blank", rel: "sponsored noopener" };

const Words = ({ name, about, out }: { name: string; about: string; /** Leads to another site. */ out?: boolean }) => (
	<span className="block min-w-0 sm:pt-6">
		<span className="relative flex items-center gap-1 text-[20px]/7 font-semibold tracking-[-0.02em] sm:justify-center">
			{name}<span className="sr-only">: </span>
			{out && <ArrowIcon width={17} height={17} className="glide -rotate-45 text-muted transition-[translate,color] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />}
		</span>
		<span className="block max-w-[230px] pt-0.5 text-[15px]/[21px] text-pretty text-muted">{about}</span>
	</span>
);

/** Up to three stand large. More of them are a little smaller, so that all five fit in one row. */
const FEW = GOLD.length + Number(OPEN) <= 3;

const app = `app group focus-ring flex items-center gap-5 rounded-[28px] sm:w-[180px] ${FEW ? "lg:w-[230px]" : "lg:w-[200px]"} sm:flex-col sm:gap-0 sm:text-center`;

/** The gold sponsors, large, and the slot for the next one. The words are below on a wide screen, beside on a phone. */
export const SponsorApps = ({ className = "" }: { className?: string }) => (
	<ul className={`flex flex-col gap-7 [--icon:96px] sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-4 sm:gap-y-12 sm:[--icon:148px] ${FEW ? "lg:gap-x-14 lg:[--icon:176px]" : ""} ${className}`}>
		{GOLD.map((sponsor) => (
			<li key={sponsor.name}>
				<a href={sponsor.url} {...away} className={app}>
					<SponsorIcon sponsor={sponsor} />
					<Words out name={sponsor.name} about={sponsor.about} />
				</a>
			</li>
		))}
		{OPEN && (
			<li>
				<Link prefetch="intent" to={PLANS_PATH} className={app}>
					<SponsorSlot />
					<Words name="Your app" about="Seen on every page by people who build with React." />
				</Link>
			</li>
		)}
	</ul>
);

/** The silver sponsors, small, below the gold ones. Nothing as long as there are none. */
export const SilverSponsors = ({ className = "" }: { className?: string }) =>
	SILVER.length ? (
		<ul aria-label="Silver sponsors" className={`flex flex-wrap gap-x-8 gap-y-5 [--icon:44px] sm:justify-center sm:gap-x-12 sm:[--icon:52px] ${className}`}>
			{SILVER.map((sponsor) => (
				<li key={sponsor.name}>
					<a href={sponsor.url} {...away} title={sponsor.about} className="app group focus-ring flex items-center gap-3 rounded-xl text-[16px] font-medium text-soft transition-colors hover:text-ink">
						<SponsorIcon sponsor={sponsor} className="app-icon-small" />
						{sponsor.name}
					</a>
				</li>
			))}
		</ul>
	) : null;

const Short = ({ icon, name, kind }: { icon: ReactNode; name: string; kind: string }) => (
	<>
		{icon}
		<span className="max-w-full min-w-0">
			<span className="block truncate text-xs/4 font-medium text-soft transition-colors group-hover:text-ink sm:text-[14px]/5 sm:text-ink">{name}</span>
			<span className="hidden truncate text-[13px]/[18px] text-muted xl:block">{kind}</span>
		</span>
	</>
);

/**
 * The gold sponsors in one line, right below what people came for. On a phone they stand like the apps at the foot of its
 * screen. The line is as high for all as for one.
 */
export function SponsorLine({ className = "" }: { className?: string }) {
	const one = "app group focus-ring flex h-full min-w-0 flex-col items-center gap-2 rounded-xl text-center sm:flex-row sm:gap-2.5 sm:text-left xl:gap-3";
	return (
		<section aria-label="Sponsors" className={`flex flex-col gap-3 px-1 sm:flex-row sm:items-center sm:gap-6 xl:gap-8 ${className}`}>
			<Link prefetch="intent" to={SPONSORS_PATH} className="focus-ring shrink-0 self-start rounded-md text-[13px]/5 font-medium text-muted transition-colors hover:text-ink sm:self-center">Sponsors</Link>
			<ul className="grid min-w-0 flex-1 auto-cols-fr grid-flow-col gap-2 [--icon:52px] sm:gap-3 sm:[--icon:36px] xl:[--icon:44px]">
				{GOLD.map((sponsor) => (
					<li key={sponsor.name} className="min-w-0">
						<a href={sponsor.url} {...away} title={sponsor.about} className={one}><Short icon={<SponsorIcon sponsor={sponsor} className="app-icon-small" />} name={sponsor.name} kind={sponsor.kind} /></a>
					</li>
				))}
				{OPEN && <li className="min-w-0"><Link prefetch="intent" to={PLANS_PATH} className={one}><Short icon={<SponsorSlot />} name="Your app" kind="This spot is open" /></Link></li>}
			</ul>
		</section>
	);
}
