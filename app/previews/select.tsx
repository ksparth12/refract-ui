import { Armchair, Coffee, Sandwich, VolumeX } from "lucide-react";
import { Button, Card, Select, SelectGroup, SelectOption } from "refract-ui";

export default function Preview() {
	return (
		<div className="grid h-full place-items-center p-5">
			<Card className="w-full max-w-xs" heading="Train to the coast" description="Friday 9:12, 2 h 40 min" actions={<Button variant="prominent">Reserve</Button>}>
				<div className="grid gap-5">
					<Select label="Seat" defaultValue="window">
						<SelectGroup label="Main coach">
							<SelectOption value="window" icon={<Armchair />}>Window</SelectOption>
							<SelectOption value="aisle" icon={<Armchair />}>Aisle</SelectOption>
						</SelectGroup>
						<SelectGroup label="Quiet coach">
							<SelectOption value="quiet" icon={<VolumeX />}>Window, quiet</SelectOption>
							<SelectOption value="table" icon={<VolumeX />} disabled>Table, sold out</SelectOption>
						</SelectGroup>
					</Select>
					<Select label="On board" placeholder="Nothing">
						<SelectOption value="coffee" icon={<Coffee />}>Coffee</SelectOption>
						<SelectOption value="lunch" icon={<Sandwich />}>Lunch</SelectOption>
					</Select>
				</div>
			</Card>
		</div>
	);
}
