import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Button, Card, SideDrawer, Slider, Switch } from "refract-ui";

const cabins = [
	{ name: "Fern cabin", price: 90, sauna: false, dogs: true },
	{ name: "Creek house", price: 130, sauna: true, dogs: true },
	{ name: "Pine loft", price: 160, sauna: true, dogs: false },
	{ name: "Moss lodge", price: 220, sauna: true, dogs: true },
];

export default function Preview() {
	const [price, setPrice] = useState(180);
	const [sauna, setSauna] = useState(false);
	const [dogs, setDogs] = useState(false);
	const found = cabins.filter((cabin) => cabin.price <= price && (!sauna || cabin.sauna) && (!dogs || cabin.dogs));
	return (
		<div className="grid h-full place-items-center p-5">
			<Card
				className="w-full max-w-sm"
				heading="Cabins in the forest"
				description={`${found.length} free this weekend`}
				actions={
					<SideDrawer
						title="Filters"
						trigger={<Button><SlidersHorizontal /> Filters</Button>}
						actions={({ close }) => <Button size="large" variant="prominent" onClick={close}>Show {found.length}</Button>}
					>
						<div className="grid gap-6">
							<Slider label="Highest price" min={80} max={240} step={10} showValue formatValue={(value) => `€${value}`} value={price} onValueChange={setPrice} />
							<Switch checked={sauna} onCheckedChange={setSauna}>Sauna</Switch>
							<Switch checked={dogs} onCheckedChange={setDogs}>Dogs welcome</Switch>
						</div>
					</SideDrawer>
				}
			>
				<ul className="grid gap-3 text-[17px]">
					{found.map(({ name, price }) => <li key={name} className="flex justify-between">{name} <span>€{price}</span></li>)}
				</ul>
			</Card>
		</div>
	);
}
