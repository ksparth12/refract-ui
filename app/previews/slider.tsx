import { useState } from "react";
import { Button, Card, Slider } from "refract-ui";

const start = { Light: 18, Contrast: -6, Warmth: 32 };
const signed = (value: number) => (value > 0 ? `+${value}` : String(value));

export default function Preview() {
	const [look, setLook] = useState(start);
	return (
		<div className="grid h-full place-items-center p-5">
			<Card className="w-full max-w-sm" heading="Adjust photo" actions={<Button onClick={() => setLook(start)}>Start over</Button>}>
				<div className="grid gap-5">
					{Object.entries(look).map(([name, value]) => (
						<Slider
							key={name}
							label={name}
							min={-50}
							max={50}
							value={value}
							onValueChange={(next) => setLook({ ...look, [name]: next })}
							showValue
							formatValue={signed}
						/>
					))}
				</div>
			</Card>
		</div>
	);
}
