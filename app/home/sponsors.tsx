import { Link } from "react-router";
import { ArrowIcon } from "~/components/icons";
import { SilverSponsors, SponsorApps } from "~/components/sponsor-icons";
import { OPEN, OPEN_WORDS, SPONSORS_PATH } from "~/sponsors";
import { COLUMN } from "./part";

/** Who helps to keep the library free, as the icons of their apps, and the slot for the next one. */
export default function Sponsors() {
	return (
		<section className="pt-28 sm:pt-40">
			<div className={`${COLUMN} flex flex-col sm:items-center`}>
				<h2 className="px-1 text-[clamp(38px,5.4vw,76px)]/[1] font-semibold tracking-[-0.045em] text-balance sm:text-center">Meet our sponsors</h2>
				<p className="max-w-[460px] px-1 pt-4 text-[16px]/6 text-pretty text-muted sm:pt-5 sm:text-center sm:text-[17px]/7">These apps help to keep Refract UI free for everyone.{OPEN && ` ${OPEN_WORDS}`}</p>
				<SponsorApps className="px-1 pt-12 sm:pt-16" />
				<SilverSponsors className="px-1 pt-12 sm:pt-16" />
				<div className="px-1 pt-12 sm:pt-16">
					<Link prefetch="intent" to={SPONSORS_PATH} className="group focus-ring glide flex h-12 items-center gap-2 rounded-2xl bg-ink px-5 text-[15px] font-medium text-floor transition-[scale,opacity] hover:opacity-90 active:scale-[0.98]">
						Become a sponsor
						<ArrowIcon className="glide transition-[translate] group-hover:translate-x-0.5 motion-reduce:transition-none" />
					</Link>
				</div>
			</div>
		</section>
	);
}
