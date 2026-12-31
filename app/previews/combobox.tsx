import { useState } from "react";
import { Card, Combobox, SelectOption } from "refract-ui";

const cities = {
	Bergen: "Norway",
	Córdoba: "Spain",
	Kraków: "Poland",
	Kyoto: "Japan",
	Lisbon: "Portugal",
	Malmö: "Sweden",
	Porto: "Portugal",
	Tórshavn: "Faroe Islands",
	Zürich: "Switzerland",
};

export default function Preview() {
	const [city, setCity] = useState<string | null>("Porto");
	return (
		<div className="flex h-full flex-col items-center p-5 pt-[14%]">
			<Card className="w-full max-w-sm" heading="Where to next?" description={city ? `${city}, ${cities[city as keyof typeof cities]}` : "Try “kra” or “zur”"}>
				<Combobox aria-label="City" placeholder="City" emptyText="No city by that name" value={city} onValueChange={setCity}>
					{Object.entries(cities).map(([name, country]) => (
						<SelectOption key={name} value={name} description={country}>{name}</SelectOption>
					))}
				</Combobox>
			</Card>
		</div>
	);
}
