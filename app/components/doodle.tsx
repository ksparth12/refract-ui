import { useEffect, useRef, useState } from "react";
import { MAKE_WAY, once, whenSeen } from "./hint";

const KEY = "refract-sidebar-hint";

/** How long it stays if nobody follows it, ms. */
const STAYS = 12000;

/**
 * Drawn by hand around the choice of glass in the sidebar, the first time someone opens a component. Goes into the
 * element it is about, and leaves as soon as that is used. It is only a picture: nothing below it is out of reach.
 */
export function Doodle() {
	const mark = useRef<HTMLDivElement>(null);
	const [state, setState] = useState<"waiting" | "shown" | "leaving">("waiting");

	useEffect(() => {
		const about = mark.current!.parentElement!;
		const leave = () => setState((last) => (last === "shown" ? "leaving" : last));
		// Who has found it already needs no hint, now or later.
		const use = () => {
			stop();
			once(KEY);
			leave();
		};
		// The component is seen first, then the hint. On small screens it waits for a visit with a sidebar.
		const show = () => {
			// One hint at a time.
			if (document.querySelector("[data-asked]")) {
				stop = whenSeen(about, 1400, show);
				return;
			}
			if (!once(KEY)) return;
			setState("shown");
			stop = whenSeen(about, STAYS, leave);
		};
		let stop = whenSeen(about, 1400, show);
		about.addEventListener("pointerdown", use);
		about.addEventListener("click", use);
		window.addEventListener(MAKE_WAY, leave);
		return () => {
			stop();
			about.removeEventListener("pointerdown", use);
			about.removeEventListener("click", use);
			window.removeEventListener(MAKE_WAY, leave);
		};
	}, []);

	return (
		<div ref={mark} aria-hidden="true" data-doodle={state} className={`doodle ${state === "leaving" ? "opacity-0" : ""}`}>
			{state !== "waiting" && (
				<>
					<svg width="244" height="80" viewBox="0 0 244 80" className="absolute -top-2.5 -left-2.5 text-ink">
						<path pathLength="1" d="M150 1C100 -4 34 -5 9 -1C-5 5 -5 58 10 69C40 81 176 80 219 71C246 63 246 25 226 13C204 2 150 2 104 9" />
					</svg>
					<div className="absolute bottom-3 left-full ml-7 text-white">
						<svg width="104" height="76" viewBox="0 0 104 76">
							<path pathLength="1" className="[animation-delay:0.6s]" d="M98 8C92 34 76 48 60 44C46 40 52 22 64 28C76 36 48 66 7 60" />
							<path pathLength="1" className="[animation-delay:1.1s]" d="M21 48C15 53 10 57 6 60C12 63 18 67 23 72" />
						</svg>
						<p className="absolute bottom-[72px] left-10 w-max -rotate-3">Change the glass here</p>
					</div>
				</>
			)}
		</div>
	);
}
