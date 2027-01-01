import type { ReactNode } from "react";
import { PageTools } from "~/components/app-shell";
import { CopyButton } from "~/components/copy-button";
import { ArrowIcon } from "~/components/icons";
import { Mark } from "~/components/logo";
import { SilverSponsors, SponsorLine } from "~/components/sponsor-icons";
import { X } from "~/components/support";
import { DemoStage } from "~/docs/parts";
import { ENTRIES } from "~/previews";
import { structuredData } from "~/schema";
import { EMAIL, PROFILE, SITE, pageMeta } from "~/site";
import { GOLD, MOST, OPEN, PLANS, SILVER, SPONSORS, SPONSORS_PATH, sponsorMail } from "~/sponsors";

const ABOUT = `Sponsor Refract UI, a free Liquid Glass library for React. Gold puts your logo on every page for $${PLANS.gold.price} a month. Silver starts at $${PLANS.silver.price}.`;
const HEADING = "Sponsor Refract UI";

export const meta = () => [
	...pageMeta({ title: "Sponsor a Liquid Glass React Library", description: ABOUT, path: SPONSORS_PATH }),
	structuredData({
		path: SPONSORS_PATH,
		name: HEADING,
		description: ABOUT,
		trail: [["Sponsors", SPONSORS_PATH]],
		about: {
			"@type": "ItemList",
			"@id": `${SITE}${SPONSORS_PATH}#list`,
			name: "Sponsors of Refract UI",
			numberOfItems: SPONSORS.length,
			itemListElement: SPONSORS.map(({ name, url }, i) => ({ "@type": "ListItem", position: i + 1, name, url })),
		},
	}),
];

/** Every place where sponsors are shown, and how each plan is shown there. */
const PLACES: [place: string, gold: string, silver?: string][] = [
	["Home page", "Large icon", "Small icon"],
	["Sponsor page", "Icon and name", "Small icon"],
	["GitHub README", "Large icon and name", "Icon and name"],
	["Shout-out on X", "Included", "Included"],
	["Link to your website", "On every page", "Included"],
	[`All ${ENTRIES.length} component pages`, "Icon and name"],
	["Every guide", "Icon and name"],
];

const ENVELOPE = <svg viewBox="0 0 48 36" className="w-full"><rect width="48" height="36" rx="6" fill="currentColor" /><path d="M3 5.5 21 20.4a4.7 4.7 0 0 0 6 0L45 5.5M3 31l13-12.5M45 31 32 18.5" fill="none" stroke="#1b82f8" strokeWidth="2.6" strokeLinecap="round" /></svg>;
const X_LOGO = <svg viewBox="0 0 24 24" fill="currentColor" className="w-full"><path d={X} /></svg>;
const GITHUB_LOGO = <svg viewBox="0 0 24 24" fill="currentColor" className="w-full"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>;
const MARK = <Mark width="100%" height="100%" />;

/** What happens after the prices, each with the icons of what it is about. */
const STEPS: { title: string; about: string; icons: [look: string, drawing: ReactNode][] }[] = [
	{ title: "Pick a plan", about: "The button opens an email to me. Your plan and my questions are already in it.", icons: [["app-icon-color app-icon-gold", MARK], ["app-icon-color app-icon-silver", MARK]] },
	{ title: "Tell me about your app", about: "Its name, its website and one sentence about it. Attach your logo.", icons: [["app-icon-color app-icon-mail !p-[calc(var(--icon)*0.21)]", ENVELOPE]] },
	{ title: "Your app goes up", about: "I put it on the site and in the README on GitHub, and write about it on X.", icons: [["app-icon-light", MARK], ["app-icon-dark", GITHUB_LOGO], ["app-icon-dark !p-[calc(var(--icon)*0.28)]", X_LOGO]] },
];

const ANSWERS: [question: string, answer: string][] = [
	["Who will see my app?", "People who build websites and apps with React. They come here to try the components and copy the code."],
	["How many sponsors are there?", `Gold never has more than ${MOST}. So your app doesn't get lost in a long wall of logos.`],
	["What should my logo look like?", "An SVG is best. A square picture works too, if it is at least 528 pixels wide. I cut the corners and fit it in."],
	["Does it work in light and dark mode?", "Yes. Your logo sits on its own app icon, so it is easy to see in both. It is shown on phones too."],
	["Where does the link go?", "Straight to your website, in a new tab. It is marked as a sponsor's link, as search engines ask for."],
	["What is my money for?", "It helps to keep Refract UI free for everyone who builds with it."],
];

const button = "group focus-ring glide flex h-12 items-center justify-center gap-2 rounded-2xl px-5 text-[15px] font-medium transition-[scale,opacity] hover:opacity-90 active:scale-[0.98]";

/** One way to sponsor. Both have the same lines at the same height, to be compared across. Gold has more light on it and the stronger button. */
const Plan = ({ id, about, spots, action }: { id: keyof typeof PLANS; about: string; spots: string; action: string }) => {
	const { name, price } = PLANS[id];
	const gold = id === "gold";
	return (
		<li className={`plan rounded-[24px] p-6 sm:p-8 ${gold ? "plan-gold" : ""}`}>
			<div className="flex items-center gap-3.5 [--icon:48px]">
				<span aria-hidden="true" className={`app-icon app-icon-color app-icon-small shrink-0 ${gold ? "app-icon-gold" : "app-icon-silver"}`}><Mark width="100%" height="100%" /></span>
				<div>
					<h3 className="text-[22px]/7 font-semibold tracking-[-0.02em]">{name}</h3>
					<p className="text-[14px]/5 text-soft">{spots}</p>
				</div>
			</div>
			<p className="flex items-baseline gap-2 pt-8">
				<span className="text-[64px]/[1] font-semibold tracking-[-0.05em] tabular-nums">${price}</span>
				<span className="text-[16px] text-soft">a month</span>
			</p>
			<p className="pt-3 text-[16px]/6 text-soft">{about}</p>
			<a href={sponsorMail(id).app} className={`plan-button mt-7 ${button}`}>
				{action}
				<ArrowIcon className="glide transition-[translate] group-hover:translate-x-0.5 motion-reduce:transition-none" />
			</a>
			<dl className="grid gap-3.5 pt-8 text-[15px]/6">
				{PLACES.map(([place, ...shown]) => {
					const how = shown[gold ? 0 : 1];
					return (
						<div key={place} className="flex items-center justify-between gap-4">
							<dt className={how ? "text-soft" : "text-muted"}>{place}</dt>
							<dd className={`text-right ${how ? "font-medium" : "text-muted"}`}>{how ?? "Not included"}</dd>
						</div>
					);
				})}
			</dl>
		</li>
	);
};

/** A way to write to the owner, as the app that it opens. */
const Way = ({ href, name, look, children }: { href: string; name: string; look: string; children: ReactNode }) => (
	<li>
		<a href={href} {...(href.startsWith("mailto") ? {} : { target: "_blank", rel: "noreferrer" })} className="app focus-ring grid justify-items-center gap-3 rounded-[24px] text-[15px]/5 font-medium">
			<span aria-hidden="true" className={`app-icon ${look}`}>{children}</span>
			{name}
		</a>
	</li>
);

const Title = ({ children, about }: { children: ReactNode; about: string }) => (
	<div className="px-1 sm:text-center">
		<h2 className="text-[clamp(34px,4.4vw,60px)]/[1.02] font-semibold tracking-[-0.042em] text-balance">{children}</h2>
		<p className="max-w-[460px] pt-4 text-[16px]/6 text-balance text-soft sm:mx-auto sm:text-[17px]/7">{about}</p>
	</div>
);

export default function Sponsors() {
	const mail = sponsorMail();
	return (
		<main className="mx-auto w-full max-w-[1160px] pb-8">
			<div className="flex items-center justify-between py-4 pl-1 max-lg:hidden">
				<p className="text-[15px] font-medium text-muted">Sponsors</p>
				<PageTools />
			</div>
			{/* The prices are what people come for, so nothing stands before them. */}
			<section id="plans" className="scroll-mt-4 pt-6 sm:pt-8">
				<h1 className="px-1 text-[clamp(40px,5vw,68px)]/[1] font-semibold tracking-[-0.048em] text-balance sm:text-center">{HEADING}</h1>
				<p className="max-w-[500px] px-1 pt-4 text-[17px]/7 text-balance text-soft sm:mx-auto sm:text-center">Show your app to people who build with React. Pick a plan, and an email to me opens.</p>
				<ul className="mx-auto grid max-w-[960px] gap-4 pt-10 sm:pt-12 md:grid-cols-2">
					<Plan id="gold" about="Seen on every page of this site." spots={OPEN ? `${MOST - GOLD.length} of ${MOST} spots open` : `All ${MOST} spots taken`} action={OPEN ? "Become a Gold sponsor" : "Ask for the next spot"} />
					<Plan id="silver" about="Seen where the sponsors are listed." spots="Open" action="Become a Silver sponsor" />
				</ul>
				<div className="flex flex-col gap-4 px-1 pt-8 sm:flex-row sm:items-center sm:justify-center sm:gap-5 sm:pt-10">
					<p className="text-[16px]/6 text-soft">Not sure which one is right for you?</p>
					<a href={mail.app} className={`plan-button self-start ${button}`}>Contact me</a>
				</div>
			</section>
			<section className="pt-28 sm:pt-40">
				<Title about={`This is how Gold looks on all ${ENTRIES.length} component pages. People try the component, and your app is right below it.`}>Seen on every component</Title>
				<div className="pt-10 sm:pt-14">
					<DemoStage id="slider" className="h-[430px] sm:h-[480px]" />
					<SponsorLine className="pt-5" />
				</div>
			</section>
			{SILVER.length > 0 && (
				<section className="pt-28 sm:pt-40">
					<Title about="Smaller than Gold, here and on the home page, with a link to the website.">And this is Silver</Title>
					<SilverSponsors className="px-1 pt-10 sm:pt-14" />
				</section>
			)}
			<section className="pt-28 sm:pt-40">
				<Title about="One email is all it takes. There is no form and no account.">How it works</Title>
				<ol className="grid gap-4 pt-10 sm:pt-14 md:grid-cols-3">
					{STEPS.map(({ title, about, icons }, i) => (
						<li key={title} className="plan rounded-[24px] p-6 sm:p-7">
							<span aria-hidden="true" className="flex items-start justify-between">
								<span className="flex gap-2.5 [--icon:52px] md:max-xl:gap-2 md:max-xl:[--icon:42px]">{icons.map(([look, drawing], at) => <span key={at} className={`app-icon app-icon-small ${look}`}>{drawing}</span>)}</span>
								<span className="text-[15px]/6 font-medium text-muted tabular-nums">{i + 1}</span>
							</span>
							<h3 className="pt-8 text-[20px]/7 font-semibold tracking-[-0.02em] md:pt-12">{title}</h3>
							<p className="pt-1.5 text-[15px]/6 text-pretty text-soft">{about}</p>
						</li>
					))}
				</ol>
				<div className="flex flex-wrap gap-3 px-1 pt-8 sm:justify-center sm:pt-10">
					<a href={mail.app} className={`bg-ink text-floor ${button}`}>
						Write to me
						<ArrowIcon className="glide transition-[translate] group-hover:translate-x-0.5 motion-reduce:transition-none" />
					</a>
					<a href={PROFILE.url} target="_blank" rel="noreferrer" className={`plan-button ${button}`}>Message me on X</a>
				</div>
			</section>
			<section className="pt-28 sm:pt-40">
				<Title about="If something is missing here, just ask me.">Good to know</Title>
				<dl className="mx-auto grid max-w-[960px] gap-x-16 gap-y-9 px-1 pt-10 sm:pt-14 md:grid-cols-2 md:gap-y-12">
					{ANSWERS.map(([question, answer]) => (
						<div key={question}>
							<dt className="text-[18px]/7 font-semibold tracking-[-0.015em]">{question}</dt>
							<dd className="pt-1.5 text-[16px]/[26px] text-pretty text-soft">{answer}</dd>
						</div>
					))}
				</dl>
			</section>
			<section className="flex flex-col pt-28 sm:items-center sm:pt-40">
				<Title about="Every message comes to me, and I answer it myself.">Write to me</Title>
				<ul className="flex gap-8 px-1 pt-10 [--icon:84px] sm:gap-12 sm:[--icon:96px]">
					<Way href={mail.app} name="Mail" look="app-icon-color app-icon-mail !p-[20%]">
						{ENVELOPE}
					</Way>
					<Way href={mail.gmail} name="Gmail" look="app-icon-light !p-[21%]">
						<svg viewBox="52 42 88 66" className="w-full"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" /><path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" /><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" /><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" /><path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" /></svg>
					</Way>
					<Way href={PROFILE.url} name="X" look="app-icon-dark !p-[27%]">
						{X_LOGO}
					</Way>
				</ul>
				<div className="flex items-center gap-2.5 px-1 pt-10 text-[18px] font-medium">
					<p>{EMAIL}</p>
					<CopyButton text={EMAIL} label="Copy the email address" />
				</div>
			</section>
		</main>
	);
}
