import { useState } from "react";
import { Rating } from "refract-ui";

const words = ["Not rated yet", "Not for me", "It was fine", "Good", "Very good", "Loved it"];

export default function Preview() {
	const [stars, setStars] = useState(4);
	return (
		<div className="grid h-full place-content-center justify-items-center gap-5 p-5">
			<Rating aria-label="Your rating" value={stars} onValueChange={setStars} formatValue={(value) => words[value]} />
			<p className="rounded-full bg-black/55 px-4 py-2 text-[15px] font-medium text-white">{words[stars]}</p>
		</div>
	);
}
