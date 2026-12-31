import { useRef, useState } from "react";
import { Card, ColorPicker } from "refract-ui";

const covers = { Clay: "#e4572e", Honey: "#f2b134", Pine: "#2f7f6d", Harbor: "#27548a", Ink: "#2b2b30" };

export default function Preview() {
	const [color, setColor] = useState("#e4572e");
	const card = useRef<HTMLDivElement>(null);
	return (
		<div className="flex h-full flex-col items-center p-3 sm:justify-center">
			<Card ref={card} className="w-full max-w-[300px]" heading="Your notebook" description="Linen cover, 160 pages">
				<div className="grid justify-items-center gap-5">
					<svg viewBox="0 0 150 200" className="h-52 drop-shadow-lg sm:h-72" aria-hidden="true">
						<rect x="8" y="6" width="138" height="190" rx="7" fill="#f4efe4" />
						<rect width="140" height="194" rx="9" fill={color} />
						<path d="M18 0v194" stroke="#000" strokeOpacity=".22" strokeWidth="2" />
						<path d="M118 0v194" stroke="#16161a" strokeWidth="6" />
					</svg>
					<div role="group" aria-label="Cover" className="flex gap-2">
						{Object.entries(covers).map(([name, one]) => (
							<button key={name} type="button" aria-label={name} aria-pressed={color === one} onClick={() => setColor(one)} style={{ background: one }} className="size-10 rounded-full border-2 border-white outline-offset-2 outline-current aria-pressed:outline-2 focus-visible:outline-3" />
						))}
					</div>
					<ColorPicker className="w-full" aria-label="Cover color" beside={card} value={color} onValueChange={setColor} swatches={Object.values(covers)}>More colors</ColorPicker>
				</div>
			</Card>
		</div>
	);
}
