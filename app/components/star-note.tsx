import { useEffect, useRef, useState, type RefObject } from "react";
import { useStars, wentToStar } from "~/live-stars";
import { REPO } from "~/site";
import { MAKE_WAY, STAR_KEY, lookedAt, once, unlessSeen, whenSeen } from "./hint";

/** How long it stays if nobody follows it, ms. */
const STAYS = 8000;
/** So many components have to be looked at, each for a while, ms. */
const ENOUGH = 3;
const LOOK = 1500;
/** Only between these widths is there nothing below the star. */
const way = () => (matchMedia("(min-width: 64rem) and (max-width: 79.99rem)").matches ? "straight" : matchMedia("(min-width: 40rem)").matches ? "around" : undefined);
const FOLLOWED = "refract-followed";

/** All from the top left of the page's main part, px. */
interface Place {
	/** The middle of the star. */
	x: number;
	top: number;
	width: number;
	height: number;
	/** Where the picture begins. */
	picture: number;
	/** The right edge of the main part. */
	right: number;
	/** Straight down where nothing is in between, or else around what is. On a phone the title is too close for either. */
	string?: "straight" | "around";
}
export interface Note {
	place?: Place;
	leaving: boolean;
}

/**
 * Asks for a star by hand, once: after someone has copied a command, or has looked at a few components. Then there is
 * something to like. The star comes alive meanwhile.
 */
export function useStarNote(id: string, picture: RefObject<HTMLElement | null>) {
	const [ask, setAsk] = useState<"copied" | "looked">();
	const [note, setNote] = useState<Note>({ leaving: false });
	const leave = useRef(() => {});

	useEffect(() => {
		const stop = whenSeen(picture.current!, LOOK, () => {
			if (lookedAt(id) >= ENOUGH) setAsk((last) => last ?? "looked");
		});
		return () => {
			stop();
			// The next page may have its picture at another height.
			leave.current();
		};
	}, [id]);

	useEffect(() => {
		// The header has one star on wide screens and another on small ones.
		const star = ask && [...document.querySelectorAll<HTMLElement>("[data-star]")].find((one) => one.offsetWidth);
		if (!star) return;
		const soon = ask === "copied" ? 250 : 600;
		let stop = () => {};
		let since = 0;
		const go = () => {
			if (!("asked" in star.dataset)) return;
			stop();
			delete star.dataset.asked;
			setNote((last) => ({ ...last, leaving: true }));
		};
		const show = () => {
			const other = document.querySelector('[data-doodle="shown"]');
			// Who copies is done with the other hint. Who only looks around may still be reading it. None goes over code.
			if (other && ask === "copied") window.dispatchEvent(new Event(MAKE_WAY));
			if (other || document.querySelector('[data-view="code"]')) {
				stop = whenSeen(star, soon, show);
				return;
			}
			if (!once(STAR_KEY)) return;
			const from = star.getBoundingClientRect();
			const main = picture.current!.offsetParent!.getBoundingClientRect();
			setNote({
				place: { x: from.left + from.width / 2 - main.left, top: from.top - main.top, width: from.width, height: from.height, picture: picture.current!.offsetTop, right: main.width, string: way() },
				leaving: false,
			});
			star.dataset.asked = "";
			since = Date.now();
			stop = whenSeen(picture.current!, STAYS, go);
		};
		stop = whenSeen(star, soon, show);
		leave.current = () => {
			const again = "asked" in star.dataset && unlessSeen(STAR_KEY, since);
			go();
			// The next component asks anew.
			if (again) setAsk(undefined);
		};
		star.addEventListener("click", go);
		star.addEventListener(FOLLOWED, go);
		window.addEventListener("resize", go);
		return () => {
			stop();
			leave.current = () => {};
			star.removeEventListener("click", go);
			star.removeEventListener(FOLLOWED, go);
			window.removeEventListener("resize", go);
			delete star.dataset.asked;
		};
	}, [ask]);

	/** To be called when a command was copied. Nothing changes for a note that is there already. */
	const copied = () => setAsk((last) => (document.querySelector("[data-star][data-asked]") ? last : "copied"));
	return { note, copied };
}

/** A loop around the star, open where the cat looks out. It goes before the header, and so passes behind what is in it. */
export const StarLoop = ({ note: { place, leaving } }: { note: Note }) =>
	place ? (
		<div aria-hidden="true" className={`doodle !z-auto text-ink ${leaving ? "opacity-0" : ""}`}>
			<svg width={place.width + 16} height={place.height + 14} viewBox="0 0 78 46" preserveAspectRatio="none" className="absolute" style={{ left: place.x - place.width / 2 - 8, top: place.top - 7 }}>
				<path pathLength="1" d="M24 2C17 2 11 4 7 8C-1 15 0 34 9 40C20 46 58 46 69 40C79 33 79 14 71 7C67 3 61 1 55 3" />
			</svg>
		</div>
	) : null;

/** From the loop to the tag in one line. Around, it runs in the gap below the star and down the margin of the page, and covers nothing. */
function Thread({ place: { x, top, height, picture, right, string } }: { place: Place }) {
	const down = picture - top - height;
	const out = right - x + 8;
	const line = string === "straight"
		? `M0 6C3 ${down * 0.35} -3 ${down * 0.65} 0 ${down + 4}`
		: `M0 6C${out * 0.3} 8 ${out * 0.6} 4 ${out - 14} 6C${out - 3} 7 ${out + 1} 13 ${out} 25C${out - 2} ${down * 0.55} ${out + 2} ${down * 0.75} ${out} ${down}C${out - 2} ${down + 17} ${out - 14} ${down + 23} 90 ${down + 20}`;
	return (
		<svg width="1" height="1" className="absolute text-ink" style={{ left: x, top: top + height }}>
			<path pathLength="1" className="[animation-delay:0.35s]" d={line} />
		</svg>
	);
}

/** What hangs on the string: words on a ground of their own, to be read on any picture. It leads to the code as the star does, which a keyboard and a screen reader have already. */
export function StarTag({ note: { place, leaving } }: { note: Note }) {
	const stars = useStars();
	return place ? (
		<div aria-hidden="true" className={`doodle ${leaving ? "opacity-0" : ""}`}>
			{place.string && <Thread place={place} />}
			<div className="absolute -translate-x-1/2" style={{ left: place.x, top: place.picture + (place.string ? -4 : 12) }}>
				<a href={REPO.url} target="_blank" rel="noreferrer" tabIndex={-1} onClick={() => (wentToStar(stars), document.querySelector("[data-star][data-asked]")?.dispatchEvent(new Event(FOLLOWED)))} className={`star-tag ${leaving ? "" : "pointer-events-auto"}`}>
					Like it? Leave a star
				</a>
			</div>
		</div>
	) : null;
}
