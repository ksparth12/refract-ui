import { useEffect, useRef, useState, type RefObject } from "react";
import { PROFILE } from "~/site";
import { FOLLOW_KEY, MAKE_WAY, lookedAt, once, whenSeen } from "./hint";

/** How long they stay if nobody follows, ms. */
const STAYS = 9000;
/** Later than the star is asked for (star-note.tsx): so many components, each looked at for a while, ms. */
const ENOUGH = 5;
const LOOK = 2500;
/** What they and their words need beside the command, px. */
const ROOM = 168;

/** All from the top left of the page's main part, px. */
interface Place {
	/** The right edge of the room. */
	x: number;
	/** The middle of the command. */
	y: number;
	/** The link to X: its left and right edge, and its lower one. */
	from: number;
	to: number;
	under: number;
}

/** Someone yellow who waves from beside the command, once, and has drawn a line to the link to X. */
export function FollowNote({ id, picture }: { id: string; picture: RefObject<HTMLElement | null> }) {
	const [place, setPlace] = useState<Place>();
	const [state, setState] = useState<"waiting" | "shown" | "leaving">("waiting");
	const leave = useRef(() => {});

	useEffect(() => {
		const element = picture.current!;
		const main = element.offsetParent!;
		let stop = () => {};
		let link: HTMLElement | undefined;
		const go = () => {
			if (!link || !("asked" in link.dataset)) return;
			stop();
			delete link.dataset.asked;
			setState("leaving");
		};
		const show = () => {
			if (lookedAt(id) < ENOUGH) return;
			// One hint at a time, and none over code.
			if (document.querySelector('[data-doodle="shown"], [data-asked], [data-view="code"]')) {
				stop = whenSeen(element, 1500, show);
				return;
			}
			link = [...document.querySelectorAll<HTMLElement>("[data-follow]")].find((one) => one.offsetWidth);
			const command = main.querySelector("[data-command]")?.getBoundingClientRect();
			const about = main.querySelector("header > p");
			if (!link || !command || !about) return;
			const words = document.createRange();
			words.selectNodeContents(about);
			const button = link.getBoundingClientRect();
			// Only where the command stands right below the link, with room beside it. Otherwise another page may have it.
			if (command.left - words.getBoundingClientRect().right < ROOM || command.top < button.bottom || command.top - button.bottom > 24) return;
			if (!once(FOLLOW_KEY)) return;
			const { left, top } = main.getBoundingClientRect();
			setPlace({ x: command.left - left - 12, y: command.top + command.height / 2 - top, from: button.left - left, to: button.right - left, under: button.bottom - top });
			setState("shown");
			link.dataset.asked = "";
			link.addEventListener("click", go, { once: true });
			stop = whenSeen(main.querySelector("[data-command]")!, STAYS, go);
		};
		stop = whenSeen(element, LOOK, show);
		leave.current = go;
		window.addEventListener("resize", go);
		window.addEventListener(MAKE_WAY, go);
		return () => {
			stop();
			go();
			link?.removeEventListener("click", go);
			window.removeEventListener("resize", go);
			window.removeEventListener(MAKE_WAY, go);
		};
	}, [id]);

	if (!place) return null;
	const { x, y, from, to, under } = place;
	// From the hand up into the gap below the buttons, along it, and twice under the link.
	const gap = under + 6;
	const hand = x - 4;
	return (
		<div aria-hidden="true" data-doodle={state} onTransitionEnd={() => state === "leaving" && setPlace(undefined)} className={`doodle ${state === "leaving" ? "opacity-0" : ""}`}>
			<svg width="1" height="1" className="absolute top-0 left-0 text-ink">
				<path pathLength="1" className="[animation-delay:0.75s] [animation-duration:0.9s]" d={`M${hand} ${y - 15}C${hand} ${gap + 1} ${hand + 8} ${gap} ${hand + 20} ${gap}C${hand + 50} ${gap - 2} ${from - 30} ${gap + 2} ${from} ${gap - 1}C${from + 20} ${gap - 2} ${to - 18} ${gap - 2.5} ${to - 7} ${gap - 1.5}C${to - 1} ${gap} ${to - 8} ${gap + 2} ${to - 18} ${gap + 2.5}C${to - 32} ${gap + 3} ${from + 16} ${gap + 2.5} ${from + 3} ${gap + 4}`} />
			</svg>
			<a href={PROFILE.url} target="_blank" rel="noreferrer" tabIndex={-1} onClick={() => leave.current()} className={`waver ${state === "shown" ? "pointer-events-auto" : ""}`} style={{ left: x, top: y }}>
				<span className="waver-words">Come say<br />hi on X</span>
				<svg width="52" height="48" viewBox="0 0 52 48">
					<g className="waver-body">
						<path className="waver-skin" d="M22 5C33 4.5 41 12 41 24C41 36 33 43.5 21.5 43C10 42.5 3 35 3.5 23.5C4 12 11 5.5 22 5Z" />
						<path className="waver-cheek" d="M10.5 28.5h.01M32.5 28.5h.01" />
						<g className="waver-eyes"><path d="M15.5 18.5v4M27.5 18.5v4" /></g>
						<path className="waver-smile" d="M14 28.5C15 36.5 28 36.5 29 28.5C24 30 19 30 14 28.5Z" />
					</g>
					<g className="waver-hand">
						<path className="waver-skin" d="M41 34C37.5 31 37.5 27 39.5 25.5C39 21.5 39.5 18 41.5 18C43 18 43 20 43 21.5C43.5 18 44.5 16.5 46 17C47.5 17.5 47 20 46.8 22C48 20 49.5 19.5 50.3 20.7C51 22 49.8 25 49 28C48 32.5 44.5 36 41 34Z" />
					</g>
				</svg>
			</a>
		</div>
	);
}
