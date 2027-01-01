import { useId, type CSSProperties } from "react";
import { COFFEE, PROFILE, REPO } from "~/site";
import { useStars, wentToStar } from "~/live-stars";
import { FOLLOW_KEY, STAR_KEY, once } from "./hint";
// Never put into the page itself: it is on every page, and a file is loaded once.
import parth from "./parth.webp?no-inline";
import "./support.css";

const STAR = "M12.00 2.60L14.65 8.36L20.94 9.10L16.28 13.39L17.53 19.60L12.00 16.50L6.47 19.60L7.72 13.39L3.06 9.10L9.35 8.36Z";
const CAT = "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.55v-2.13c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z";
/** The logo of Buy Me a Coffee, as they give it out. Its coffee is drawn apart, so that it can move. */
const CUP = "M34.1896 13.3639L33.916 11.9762C33.6706 10.7312 33.1134 9.55468 31.8426 9.10468C31.4353 8.96073 30.9732 8.89885 30.6608 8.60086C30.3485 8.30288 30.2562 7.84009 30.1839 7.41094C30.0502 6.62326 29.9244 5.83492 29.7873 5.04859C29.6689 4.37257 29.5753 3.61315 29.267 2.99296C28.8657 2.16022 28.033 1.67322 27.205 1.35102C26.7807 1.19173 26.3477 1.05698 25.9081 0.947426C23.8394 0.398542 21.6644 0.196746 19.5362 0.0817228C16.9817 -0.0600379 14.4204 -0.0173274 11.872 0.209526C9.97525 0.383071 7.97745 0.592939 6.17495 1.25281C5.51616 1.49429 4.8373 1.7842 4.33634 2.29609C3.72169 2.92502 3.52104 3.89768 3.96982 4.68199C4.28886 5.23895 4.82927 5.63245 5.40246 5.89276C6.14906 6.22818 6.92877 6.48341 7.72865 6.65421C9.95585 7.14928 12.2626 7.34368 14.538 7.42641C17.0599 7.52878 19.5859 7.44582 22.0958 7.1782C22.7165 7.10959 23.336 7.0273 23.9545 6.93134C24.6828 6.81901 25.1503 5.86115 24.9356 5.19388C24.6788 4.39611 23.9886 4.08669 23.208 4.2071C23.093 4.22526 22.9786 4.24208 22.8636 4.25889L22.7807 4.271C22.5163 4.30463 22.2518 4.33602 21.9874 4.36517C21.4412 4.42437 20.8937 4.4728 20.3448 4.51046C19.1155 4.59656 17.8828 4.63625 16.6508 4.63827C15.4403 4.63827 14.229 4.60396 13.0211 4.52392C12.47 4.48759 11.9202 4.4414 11.3718 4.38535C11.1223 4.35912 10.8735 4.33154 10.6247 4.3006L10.3879 4.27033L10.3364 4.26293L10.091 4.22728C9.58933 4.15127 9.08771 4.06382 8.59144 3.95822C8.54136 3.94704 8.49657 3.91902 8.46446 3.87879C8.43236 3.83855 8.41486 3.7885 8.41486 3.73691C8.41486 3.68533 8.43236 3.63528 8.46446 3.59504C8.49657 3.55481 8.54136 3.52679 8.59144 3.51561H8.6008C9.03086 3.42346 9.46426 3.34476 9.899 3.27615C10.0439 3.25328 10.1893 3.23086 10.3351 3.20888H10.3391C10.6113 3.19072 10.8849 3.14162 11.1557 3.10933C13.5125 2.86279 15.8832 2.77874 18.2513 2.85776C19.4011 2.89139 20.5501 2.95933 21.6945 3.07637C21.9406 3.10193 22.1854 3.12884 22.4302 3.15911C22.5238 3.17054 22.6181 3.18399 22.7124 3.19543L22.9024 3.22301C23.4562 3.30597 24.0071 3.40664 24.5551 3.52503C25.367 3.70261 26.4097 3.76046 26.7709 4.65508C26.8859 4.93894 26.9381 5.25442 27.0016 5.5524L27.0826 5.93245C27.0847 5.93927 27.0863 5.94624 27.0873 5.9533C27.2785 6.85017 27.4701 7.74704 27.6618 8.64391C27.6758 8.71017 27.6762 8.77862 27.6628 8.84501C27.6493 8.9114 27.6225 8.97429 27.5838 9.02977C27.5451 9.08525 27.4955 9.13212 27.4381 9.16746C27.3806 9.2028 27.3165 9.22585 27.2498 9.23517H27.2444L27.1274 9.25132L27.0117 9.26679C26.6452 9.31477 26.2782 9.35961 25.9108 9.40132C25.1871 9.48428 24.4623 9.55603 23.7364 9.61657C22.294 9.7372 20.8486 9.81635 19.4004 9.85401C18.6625 9.87374 17.9247 9.88294 17.1872 9.88159C14.2517 9.87926 11.3188 9.70768 8.40283 9.36769C8.08714 9.33002 7.77145 9.28966 7.45577 9.24863C7.70056 9.28024 7.27786 9.22441 7.19225 9.2123C6.9916 9.18405 6.79095 9.15468 6.5903 9.12419C5.91679 9.02262 5.24729 8.8975 4.57511 8.78786C3.76249 8.65333 2.98531 8.72059 2.25026 9.12419C1.6469 9.45624 1.15857 9.96544 0.850401 10.5838C0.533376 11.243 0.439071 11.9608 0.297279 12.6691C0.155487 13.3774 -0.0652275 14.1395 0.0183763 14.8666C0.198292 16.4359 1.28915 17.7113 2.85823 17.9965C4.33434 18.2655 5.81847 18.4835 7.30662 18.6691C13.1524 19.3892 19.0582 19.4753 24.9223 18.9261C25.3998 18.8812 25.8767 18.8324 26.3529 18.7794C26.5016 18.763 26.6521 18.7802 26.7934 18.8299C26.9347 18.8795 27.0631 18.9603 27.1693 19.0663C27.2755 19.1724 27.3567 19.3009 27.4071 19.4426C27.4575 19.5843 27.4757 19.7356 27.4605 19.8853L27.312 21.3369C27.0128 24.2701 26.7136 27.2031 26.4144 30.1358C26.1023 33.2157 25.7882 36.2953 25.472 39.3747C25.3829 40.242 25.2937 41.109 25.2045 41.9758C25.1189 42.8294 25.1069 43.7099 24.9457 44.5534C24.6915 45.8799 23.7986 46.6945 22.4957 46.9925C21.3021 47.2657 20.0827 47.4091 18.8586 47.4203C17.5016 47.4277 16.1452 47.3672 14.7881 47.3746C13.3395 47.3826 11.5651 47.2481 10.4468 46.1638C9.46426 45.2113 9.32849 43.72 9.19472 42.4306C9.01637 40.7234 8.83957 39.0164 8.66434 37.3097L7.68116 27.8192L7.0451 21.6786C7.0344 21.577 7.0237 21.4768 7.01367 21.3745C6.93742 20.642 6.42176 19.925 5.60913 19.962C4.91354 19.9929 4.12299 20.5875 4.20458 21.3745L4.67611 25.927L5.65126 35.3442C5.92905 38.0191 6.20617 40.6944 6.48262 43.3703C6.53613 43.8828 6.58628 44.3967 6.64247 44.9093C6.94812 47.7102 9.075 49.2196 11.7089 49.6448C13.2472 49.8936 14.8229 49.9448 16.384 49.9703C18.3851 50.0026 20.4063 50.08 22.3747 49.7154C25.2915 49.1773 27.4799 47.2185 27.7922 44.1801C27.8814 43.303 27.9706 42.4256 28.0597 41.548C28.3563 38.6458 28.6523 35.7433 28.9479 32.8406L29.9151 23.3562L30.3585 19.0095C30.3806 18.794 30.4711 18.5913 30.6166 18.4315C30.7621 18.2717 30.9549 18.1633 31.1665 18.1223C32.0005 17.9588 32.7977 17.6796 33.391 17.0413C34.3354 16.0249 34.5233 14.6998 34.1896 13.3639ZM2.81542 14.3016C2.82813 14.2955 2.80472 14.4052 2.79469 14.4563C2.79268 14.3789 2.7967 14.3103 2.81542 14.3016ZM2.89635 14.9312C2.90304 14.9265 2.9231 14.9534 2.94384 14.9857C2.9124 14.9561 2.89234 14.9339 2.89568 14.9312H2.89635ZM2.97594 15.0368C3.0047 15.0859 3.02009 15.1168 2.97594 15.0368V15.0368ZM3.13579 15.1673H3.1398C3.1398 15.172 3.14716 15.1767 3.14984 15.1814C3.1454 15.1762 3.14048 15.1715 3.13513 15.1673H3.13579ZM31.1277 14.9722C30.828 15.2588 30.3766 15.392 29.9305 15.4586C24.9276 16.2052 19.8519 16.5832 14.7942 16.4164C11.1745 16.292 7.59287 15.8877 4.00928 15.3785C3.65815 15.3287 3.27758 15.2642 3.03614 15.0038C2.58133 14.5128 2.80472 13.524 2.9231 12.9307C3.03145 12.3872 3.23879 11.6628 3.88154 11.5854C4.88478 11.467 6.04989 11.8928 7.04243 12.0442C8.2374 12.2276 9.43684 12.3744 10.6407 12.4848C15.7787 12.9556 21.0029 12.8823 26.1181 12.1935C27.0505 12.0675 27.9795 11.9211 28.9051 11.7543C29.7298 11.6056 30.6441 11.3264 31.1424 12.1854C31.4841 12.7706 31.5296 13.5536 31.4768 14.2148C31.4605 14.5029 31.3354 14.7739 31.127 14.9722H31.1277Z";
const INSIDE = "M8.17 19 10.4987 43.0444C10.563 43.8284 10.9181 44.5594 11.4935 45.0923 12.0689 45.6251 12.8225 45.9208 13.6047 45.9207H20.7385C21.5205 45.9207 22.274 45.6249 22.8493 45.092 23.4245 44.5592 23.7795 43.8283 23.8438 43.0444L26.1 19Z";
export const X = "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z";
const HEART = "M12 21.6C7.2 17.6 2 13.4 2 8.2 2 5 4.5 2.6 7.5 2.6c1.8 0 3.5.9 4.5 2.4 1-1.5 2.7-2.4 4.5-2.4C19.5 2.6 22 5 22 8.2c0 5.2-5.2 9.4-10 13.4Z";
const DOTS = ["#f91880", "#ffb02e", "#1d9bf0", "#00ba7c", "#9f6bff", "#ff7ab8", "#5fd0ff"];
const WAVE = `M-26 23.4${"c3.1 1.9 5.9 1.7 9 0s5.9-1.7 9 0".repeat(5)}V60H-26Z`;

const Cat = ({ className }: { className: string }) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={`shrink-0 ${className}`}><path d={CAT} /></svg>;

/** Fills up when its link is pointed at. */
function Star({ className }: { className: string }) {
	const id = useId();
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 overflow-visible ${className}`}>
			<g className="support-spin">
				<clipPath id={id}><path d={STAR} /></clipPath>
				<g clipPath={`url(#${id})`}><g className="support-level"><path className="support-slosh" d="M-24 2q3-2.4 6 0t6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0V32H-24Z" /></g></g>
				<path d={STAR} className="support-line" />
			</g>
		</svg>
	);
}

/** The coffee in it sloshes, and it steams, when its link is pointed at. */
function Cup({ className }: { className: string }) {
	const id = useId();
	return (
		<svg viewBox="0 0 35 50" aria-hidden="true" className={`shrink-0 overflow-visible ${className}`}>
			{[11, 17.5, 24].map((x, i) => <path key={x} d={`M${x}-3.5c-3.4-3.2 3.4-5.4 0-9`} pathLength="1" className="support-steam" style={{ "--late": `${[0.25, 0, 0.45][i]}s` } as CSSProperties} />)}
			<g className="support-tip">
				<clipPath id={id}><path d={INSIDE} /></clipPath>
				<g clipPath={`url(#${id})`}><g className="support-even"><path d={WAVE} className="support-coffee" /></g></g>
				<path d={CUP} fill="currentColor" />
			</g>
		</svg>
	);
}

/** Comes up and is liked, the way X does it: it turns pink in a ring, and dots fly off. */
const Heart = ({ className }: { className: string }) => (
	<svg viewBox="0 2.4 24 24" aria-hidden="true" className={`shrink-0 overflow-visible ${className}`}>
		<circle cx="12" cy="12" r="11" className="support-ring" />
		{DOTS.map((color, i) => (
			// A wide fan, as there is little room above and the button is below.
			<g key={color} transform={`translate(12 13) scale(1.25 0.6) rotate(${(i - 3) * 34}) translate(-12 -12)`}>
				<circle cx="12" cy="12" r="2" fill={color} className="support-dot" />
				<circle cx="15" cy="14" r="1.3" fill={color} className="support-dot" />
			</g>
		))}
		<path d={HEART} className="support-heart" />
	</svg>
);

/** Turns into a plus when its link is pointed at. */
const Follow = ({ className }: { className: string }) => (
	<svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 overflow-visible ${className}`}>
		<path d={X} fill="currentColor" className="support-x" />
		<path d="M12 2.5V21.5M2.5 12H21.5" className="support-plus" />
	</svg>
);

const short = (count: number) => (count < 1000 ? String(count) : `${(Math.floor(count / 100) / 10).toFixed(1).replace(".0", "")}k`);

/** How many stars there are. Pointed at, it turns to what it would be with one more. */
function Count({ stars }: { stars: number }) {
	const [now, next] = [short(stars), short(stars + 1)];
	const parts = now.length === next.length ? [...now].map((digit, i) => [digit, next[i]!]) : [[now, next]];
	return (
		<span aria-hidden="true" className="flex tabular-nums">
			{parts.map(([from, to], i) => (
				<span key={i} className="grid h-[1.4em] overflow-hidden leading-[1.4]">
					<span className={from === to ? "" : "support-roll"}>{from}</span>
					{from !== to && <span className="support-roll">{to}</span>}
				</span>
			))}
		</span>
	);
}

const pill = "relative flex items-center gap-1.5 rounded-full font-semibold whitespace-nowrap";
const behind = "absolute left-1/2 -top-[5px] -translate-x-1/2 text-ink transition-[top,rotate] duration-500 ease-[cubic-bezier(0.3,1.6,0.5,1)] motion-reduce:transition-none";

/**
 * To the owner on X, to the code, with its stars, and to buy a coffee. Behind each hides a heart or a logo that comes up to look. With words
 * for the footer. In the header, close to the edge of the window, they come up less far.
 */
export function Support({ words, className = "" }: { words?: boolean; className?: string }) {
	const stars = useStars();
	const size = words ? "h-9 px-4" : "h-8 px-3";
	return (
		<div className={`flex items-center ${words ? "gap-2" : "gap-1.5"} sm:gap-2.5 ${words ? "flex-wrap gap-y-5 text-[14px]" : "shrink-0 text-[13px]"} ${className}`}>
			{/* In the header of a phone there is only room for the X, and on a narrow one the coffee is only its cup. */}
			<a href={PROFILE.url} data-follow={words ? undefined : ""} onClick={() => once(FOLLOW_KEY)} target="_blank" rel="noreferrer" aria-label={`Follow ${PROFILE.name} on X`} title={PROFILE.name} className="support group focus-ring relative rounded-full">
				<Heart className={`${behind} size-[22px] ${words ? "group-hover:-top-[19px] group-focus-visible:-top-[19px]" : "group-hover:-top-[15px] group-focus-visible:-top-[15px] group-data-asked:-top-[15px]"}`} />
				<span className={`${pill} ${words ? "h-9 pr-4 pl-1" : "h-8 pr-3 pl-1 max-sm:w-8 max-sm:justify-center max-sm:p-0"} bg-frame text-ink`}>
					<img src={parth} alt="" width="28" height="28" draggable={false} className={`support-me rounded-full ${words ? "size-7" : "size-6 max-sm:hidden"}`} />
					<Follow className="size-3.5" />
					{words && "Follow on X"}
				</span>
			</a>
			<a href={REPO.url} data-star={words ? undefined : ""} onClick={() => (once(STAR_KEY), wentToStar(stars))} target="_blank" rel="noreferrer" aria-label={stars === undefined ? "Star on GitHub" : `Star on GitHub, ${stars} so far`} className="support group focus-ring relative rounded-full">
				<Cat className={`${behind} size-[26px] group-hover:-rotate-6 group-data-asked:-top-[14px] group-data-asked:-rotate-6 ${words ? "group-hover:-top-[17px] group-focus-visible:-top-[17px]" : "group-hover:-top-[14px] group-focus-visible:-top-[14px]"}`} />
				<span className={`${pill} ${size} bg-frame text-ink`}><Star className="size-4" />{stars === undefined ? "Star" : <Count stars={stars} />}{words && <span className="font-medium text-soft">on GitHub</span>}</span>
			</a>
			<a href={COFFEE} target="_blank" rel="noreferrer" aria-label="Buy me a coffee" className="support group focus-ring relative rounded-full">
				<Cup className={`${behind} h-[30px] ${words ? "group-hover:-top-[21px] group-focus-visible:-top-[21px]" : "group-hover:-top-[12px] group-focus-visible:-top-[12px] max-[429px]:hidden"}`} />
				<span className={`${pill} ${size} bg-(--bmc) text-[#0d0c22] ${words ? "" : "max-[429px]:w-8 max-[429px]:justify-center max-[429px]:p-0"}`}>
					{words ? "Buy me a coffee" : <><span className="max-[429px]:hidden">Coffee</span><Cup className="h-[19px] min-[430px]:hidden" /></>}
				</span>
			</a>
		</div>
	);
}
