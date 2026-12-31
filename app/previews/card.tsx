import { useState } from "react";
import { Button, Card } from "refract-ui";

export default function Preview() {
	const [saved, setSaved] = useState(false);
	return (
		<div className="grid h-full place-items-center p-5">
			<Card
				className="w-full max-w-sm"
				heading="Evening sail"
				description="Old harbor, pier 4"
				actions={
					<>
						<Button variant="prominent" onClick={() => setSaved(!saved)}>{saved ? "Seat saved" : "Save a seat"}</Button>
						<Button>Directions</Button>
					</>
				}
			>
				<dl className="grid grid-cols-3 gap-4">
					<div><dt className="text-[13px]">Leaves</dt><dd className="text-xl font-semibold">18:40</dd></div>
					<div><dt className="text-[13px]">Back</dt><dd className="text-xl font-semibold">21:15</dd></div>
					<div><dt className="text-[13px]">Seats left</dt><dd className="text-xl font-semibold">{saved ? 5 : 6}</dd></div>
				</dl>
			</Card>
		</div>
	);
}
