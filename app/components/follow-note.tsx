import { useEffect, useRef, useState, type RefObject } from "react";
import { PROFILE } from "~/site";
import { FOLLOW_KEY, MAKE_WAY, lookedAt, once, unlessSeen, whenSeen } from "./hint";

/** How long they stay if nobody follows, ms. */
const STAYS = 9000;
/** Later than the star is asked for (star-note.tsx): so many components, each looked at for a while, ms. */
const ENOUGH = 5;
const LOOK = 1500;
/** What they and their words need beside the command, px. */
const ROOM = 176;

/** All from the top left of the page's main part, px. */
interface Place {
	/** The right edge of the room. */
	x: number;
	/** The middle of the command. */
	y: number;
	/** The link to X: its left and right edge, its upper and its lower one. */
	from: number;
	to: number;
	over: number;
	under: number;
}

/** Someone yellow who waves from beside the command, once, and holds a string that goes around the link to X. */
export function FollowNote({ id, picture }: { id: string; picture: RefObject<HTMLElement | null> }) {
	const [place, setPlace] = useState<Place>();
	const [state, setState] = useState<"waiting" | "shown" | "leaving">("waiting");
	const leave = useRef(() => {});

	useEffect(() => {
		const element = picture.current!;
		const main = element.offsetParent!;
		let stop = () => {};
		let link: HTMLElement | undefined;
		let since = 0;
		const go = () => {
			if (!link || !("asked" in link.dataset)) return;
			stop();
			delete link.dataset.asked;
			setState("leaving");
		};
		/** Not for a click: who has followed is done. */
		const interrupt = () => {
			if (link && "asked" in link.dataset) unlessSeen(FOLLOW_KEY, since);
			go();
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
			setPlace({ x: command.left - left - 12, y: command.top + command.height / 2 - top, from: button.left - left, to: button.right - left, over: button.top - top, under: button.bottom - top });
			setState("shown");
			link.dataset.asked = "";
			since = Date.now();
			link.addEventListener("click", go, { once: true });
			stop = whenSeen(main.querySelector("[data-command]")!, STAYS, go);
		};
		stop = whenSeen(element, LOOK, show);
		leave.current = go;
		window.addEventListener("resize", go);
		window.addEventListener(MAKE_WAY, interrupt);
		return () => {
			stop();
			interrupt();
			link?.removeEventListener("click", go);
			window.removeEventListener("resize", go);
			window.removeEventListener(MAKE_WAY, interrupt);
		};
	}, [id]);

	if (!place) return null;
	const { x, y, from, to, over, under } = place;
	// From the hand up into the gap below the buttons, along it, and around the link. Open at the top, where the heart looks out.
	const gap = under + 6;
	const middle = (from + to) / 2;
	const center = (over + under) / 2;
	return (
		<div aria-hidden="true" data-doodle={state} onTransitionEnd={(event) => event.target === event.currentTarget && state === "leaving" && setPlace(undefined)} className={`doodle ${state === "leaving" ? "opacity-0" : ""}`}>
			<svg width="1" height="1" className="absolute top-0 left-0 text-ink">
				<path pathLength="1" className="[animation-delay:0.6s] [animation-duration:1.1s]" d={`M${x - 6} ${y + 8}C${x + 7} ${y - 4} ${x - 5} ${gap + 1} ${x + 18} ${gap}C${x + 40} ${gap - 1.5} ${from - 24} ${gap + 1.5} ${from + 12} ${gap}C${middle} ${gap - 0.5} ${to - 20} ${gap + 1} ${to - 10} ${gap - 1}C${to + 8} ${gap - 5} ${to + 8} ${over - 2} ${to - 9} ${over - 6}Q${to - 13} ${over - 7} ${middle + 15} ${over - 6.5}`} />
				<path pathLength="1" className="[animation-delay:1.65s] [animation-duration:0.35s]" d={`M${middle - 15} ${over - 6}C${from - 2} ${over - 6} ${from - 7} ${center - 10} ${from - 5.5} ${center + 2}C${from - 5} ${under - 3} ${from + 1} ${under + 3} ${from + 9} ${gap + 1}`} />
			</svg>
			<a href={PROFILE.url} target="_blank" rel="noreferrer" tabIndex={-1} onClick={() => leave.current()} className={`waver ${state === "shown" ? "pointer-events-auto" : ""}`} style={{ left: x, top: y }}>
				<span className="waver-words">Come say<br />hi on X</span>
				<svg width="64" height="52" viewBox="0 0 64 52">
					<defs>
						<radialGradient id="waver-skin" cx="0.4" cy="0.25" r="0.85">
							<stop stopColor="#ffec80" />
							<stop offset="0.5" stopColor="#ffcf33" />
							<stop offset="1" stopColor="#f9a11b" />
						</radialGradient>
					</defs>
					<g className="waver-body">
						<circle cx="38" cy="27" r="21" fill="url(#waver-skin)" />
						<ellipse cx="25.5" cy="30.5" rx="3.6" ry="2.4" className="waver-cheek" />
						<ellipse cx="51" cy="30.5" rx="3.6" ry="2.4" className="waver-cheek" />
						<g className="waver-eyes"><ellipse cx="31.5" cy="22.5" rx="2.5" ry="3.7" /><ellipse cx="45" cy="22.5" rx="2.5" ry="3.7" /></g>
						<path className="waver-mouth" d="M28.5 30.5Q38.25 33 48 30.5C47.5 37.5 43.5 41 38.25 41S29 37.5 28.5 30.5Z" />
						<path className="waver-tongue" d="M32.8 39C34.5 36.2 42 36.2 43.7 39C42.2 40.4 40.3 41 38.25 41S34.3 40.4 32.8 39Z" />
					</g>
					{/* The same lines twice: wide ones make the edge. */}
					<g className="waver-hand">
						{["waver-edge", "waver-fingers"].map((part) => (
							<path key={part} className={part} d="M6.5 25L3.8 17.5M10 24L9 13.5M13.5 24.5L14.5 14.5M14.5 29L19.5 23.5M8.5 28.5C9 32 13 32 13.5 28.5Z" />
						))}
					</g>
					<circle cx="58" cy="34" r="4.6" className="waver-fist" />
				</svg>
			</a>
		</div>
	);
}
