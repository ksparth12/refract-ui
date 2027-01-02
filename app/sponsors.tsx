import type { ComponentProps, ReactNode } from "react";
import wensity from "./logos/wensity.webp";
import { EMAIL } from "./site";

/** What a sponsor can choose, with the price for a month in dollars. What each one gets is on the page of the sponsors. */
export const PLANS = {
	gold: { name: "Gold", price: 200 },
	silver: { name: "Silver", price: 100 },
};

export interface Sponsor {
	name: string;
	plan: keyof typeof PLANS;
	url: string;
	/** What it is, in one short sentence. */
	about: string;
	/** The same in two or three words, for where there is little room. */
	kind: string;
	/** Its logo, without a background. What is `currentColor` in it follows light and dark. */
	logo?: ReactNode;
	/** Or its whole icon as a square picture, 528 px wide. The corners are cut here. */
	picture?: string;
	/** Its icon is black, not white. */
	dark?: boolean;
	/** The color of its icon, if it is neither. */
	ground?: string;
}

const Logo = (props: ComponentProps<"svg">) => <svg aria-hidden="true" className="size-full" {...props} />;

/** Everyone who sponsors Refract UI, in the order they came. The README has the same list. */
export const SPONSORS: Sponsor[] = [
	{
		name: "Wensity UI",
		plan: "gold",
		url: "https://ui.wensity.com",
		about: "React components, blocks, templates, icons and skill files.",
		kind: "UI library",
		picture: wensity,
	},
	{
		name: "Skimbly",
		plan: "gold",
		url: "https://skimbly.com",
		about: "Schedules your social posts, from one calendar or from Claude and ChatGPT.",
		kind: "Social scheduling",
		dark: true,
		logo: (
			<Logo viewBox="2 2 44 44" fill="currentColor">
				<circle cx="8.9" cy="11.1" r="4.3" />
				<circle cx="22.9" cy="11.1" r="5.4" />
				<circle cx="36.9" cy="11.1" r="6.5" />
				<circle cx="22.9" cy="25.1" r="4.3" />
				<circle cx="36.9" cy="25.1" r="5.4" />
				<circle cx="36.9" cy="39.1" r="4.3" />
			</Logo>
		),
	},
	{
		name: "Ranky",
		plan: "silver",
		url: "https://ranky.dev",
		about: "Audits your whole site after every deploy.",
		kind: "SEO audits",
		dark: true,
		logo: <Logo viewBox="2 2 20 20" fill="#f56a00"><path d="M4.92 19.08A9.8 9.8 0 1 1 19.46 18.66L16.21 13.93Q15.73 13.23 15.22 13.91L13.88 15.70Q13.49 16.22 13.12 15.69L10.62 12.07Q10.13 11.37 9.66 12.07Z" /></Logo>,
	},
	{
		name: "Doblique",
		plan: "silver",
		url: "https://doblique.com",
		about: "Free online tools for PDFs, images and more.",
		kind: "Free online tools",
		ground: "linear-gradient(160deg, #8fcbfb, #4ba8f7 50%, #1890ec)",
		logo: <Logo viewBox="0 0 831 723" fill="#121316"><path d="M83.347 2.165C70.926 2.978 63.648 4.6 53.035 8.919C41.418 13.646 35.051 17.95 25.347 27.634C17.418 35.547 15.511 38.153 11.084 47.134C8.273 52.835 4.973 61.1 3.751 65.5L1.528 73.5L1.237 267.5C1.077 374.2 1.071 470.046 1.223 480.491L1.5 499.482L9.5 489.513C19.158 477.478 47.911 447.872 59.731 437.792C64.435 433.782 71.921 427.383 76.369 423.573C123.82 382.922 195.453 343.61 257 324.441C261.675 322.985 267.734 320.996 270.464 320.021L275.428 318.25L276.674 311.5C284.043 271.573 315.464 236.493 361.233 217.096C385.169 206.952 410.045 201.991 440.624 201.263C471.039 200.539 494.115 203.705 518.288 211.921C532.882 216.881 539.067 219.704 551.915 227.268C560.498 232.321 564.773 235.77 574.52 245.5C582.043 253.01 587.842 259.786 590.02 263.609L593.5 269.718L607 270.377C653.549 272.648 679.921 278.969 714.322 296.1C723.024 300.433 732.188 305.446 734.687 307.239L739.231 310.5L719.365 311.684C632.427 316.867 550.634 333.199 458.5 363.775C351.261 399.363 241.508 454.079 155 515.082C76.136 570.694 19.804 631.053 3.419 677.5C0.721 685.146 0.898 698.226 3.778 704.1C6.844 710.354 12.402 715.753 19 718.887L24.5 721.5H252.5C499.601 721.5 487.645 721.75 522.392 715.861C561.753 709.189 593.266 699.035 628.52 681.662C654.06 669.076 678.937 653.615 695.278 640.171C733.589 608.651 759.829 578.901 781.031 542.947C807.734 497.665 822.144 454.743 828.183 402.5C829.804 388.48 829.8 345.865 828.177 331.5C817.184 234.199 769.3 144.381 696.5 84.506C638.03 36.416 569.785 9.653 488.436 2.91C473.469 1.67 101.369 0.985 83.347 2.165" /></Logo>,
	},
	{
		name: "Layro",
		plan: "silver",
		url: "https://layro.dev",
		about: "React components for coding agents.",
		kind: "React components",
		ground: "#e6b800",
		logo: <Logo viewBox="2.5 2.5 11 11" fill="#000"><path d="M3.6 3H5.4A.6.6 0 0 1 6 3.6V9.4A.6.6 0 0 0 6.6 10H12.4A.6.6 0 0 1 13 10.6V12.4A.6.6 0 0 1 12.4 13H3.6A.6.6 0 0 1 3 12.4V3.6A.6.6 0 0 1 3.6 3ZM7.8 3H12.2A.8.8 0 0 1 13 3.8V8.2A.8.8 0 0 1 12.2 9H7.8A.8.8 0 0 1 7 8.2V3.8A.8.8 0 0 1 7.8 3Z" /></Logo>,
	},
];

/** They are on every page. */
export const GOLD = SPONSORS.filter(({ plan }) => plan === "gold");
/** They are on the home page and on the page of the sponsors, smaller. */
export const SILVER = SPONSORS.filter(({ plan }) => plan === "silver");
/** There are never more gold sponsors than this. */
export const MOST = 5;
/** Whether there is a place for another one. */
export const OPEN = GOLD.length < MOST;
/** The open places, in words. */
export const OPEN_WORDS = MOST - GOLD.length === 1 ? "One Gold spot is open." : `${["", "", "Two", "Three", "Four", "Five"][MOST - GOLD.length]} Gold spots are open.`;

export const SPONSORS_PATH = "/sponsors";

/** An email to the owner, with the plan and the questions to answer already in it: for the reader's mail app, and for Gmail in the browser. */
export const sponsorMail = (plan?: keyof typeof PLANS) => {
	const chosen = plan ? `${PLANS[plan].name}, $${PLANS[plan].price} a month` : "";
	const subject = encodeURIComponent(`Sponsoring Refract UI${plan ? `: ${PLANS[plan].name}` : ""}`);
	const body = encodeURIComponent(`Hi Parth,\n\nI would like to sponsor Refract UI.\n\nPlan: ${chosen}\nName: \nWebsite: \nWhat it is, in one sentence: \n\n`);
	return {
		app: `mailto:${EMAIL}?subject=${subject}&body=${body}`,
		gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}&body=${body}`,
	};
};
