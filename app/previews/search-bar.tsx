import { useState } from "react";
import { Card, SearchField } from "refract-ui";

const plants = [
	["Boston fern", "Shade, water twice a week"],
	["Jade plant", "Sun, water twice a month"],
	["Peace lily", "Half shade, water weekly"],
	["Snake plant", "Anywhere, water monthly"],
	["Spider plant", "Half shade, water weekly"],
] as const;

export default function Preview() {
	const [text, setText] = useState("");
	const found = plants.filter((plant) => plant.join(" ").toLowerCase().includes(text.trim().toLowerCase()));
	return (
		<div className="flex h-full flex-col items-center gap-4 p-5 pt-[12%]">
			<SearchField className="w-full max-w-md" aria-label="Search plants" placeholder="Name, light or water" value={text} onValueChange={setText} />
			<Card className="w-full max-w-md">
				<ul className="grid gap-4">
					{found.map(([name, care]) => (
						<li key={name}>
							<b className="block text-[17px] font-semibold">{name}</b>
							<span className="text-[15px]">{care}</span>
						</li>
					))}
					{!found.length && <li className="text-[15px]">No plant like that here.</li>}
				</ul>
			</Card>
		</div>
	);
}
