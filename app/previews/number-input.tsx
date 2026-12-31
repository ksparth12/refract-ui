import { useState } from "react";
import { Card, NumberField } from "refract-ui";

const euros = new Intl.NumberFormat("en", { style: "currency", currency: "EUR" });

export default function Preview() {
	const [bags, setBags] = useState<number | null>(2);
	const [grams, setGrams] = useState<number | null>(250);
	return (
		<div className="grid h-full place-items-center p-5">
			<Card className="w-full max-w-xs" heading="House blend" description="Roasted on Tuesday, whole beans">
				<div className="grid gap-5">
					<NumberField label="Bags" min={1} max={20} value={bags} onValueChange={setBags} />
					<NumberField label="In each" min={250} max={1000} step={250} format={{ style: "unit", unit: "gram" }} value={grams} onValueChange={setGrams} />
					<p className="flex justify-between text-[17px] font-semibold">
						Total <span>{euros.format((bags ?? 0) * (grams ?? 0) * 0.036)}</span>
					</p>
				</div>
			</Card>
		</div>
	);
}
