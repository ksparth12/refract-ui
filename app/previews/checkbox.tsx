import { useState } from "react";
import { Card, Checkbox, Radio, RadioGroup } from "refract-ui";

const things = ["Rain jacket", "Warm socks", "Headlamp"];

export default function Preview() {
	const [packed, setPacked] = useState(["Rain jacket"]);
	const all = packed.length === things.length;
	return (
		<div className="grid h-full place-items-center p-5">
			<Card className="w-full max-w-sm" heading="Weekend in the hills">
				<div className="grid gap-4">
					<Checkbox checked={all} indeterminate={!all && packed.length > 0} onCheckedChange={() => setPacked(all ? [] : things)}>
						Everything
					</Checkbox>
					<div className="grid gap-4 ps-8">
						{things.map((thing) => (
							<Checkbox
								key={thing}
								checked={packed.includes(thing)}
								onCheckedChange={(on) => setPacked(on ? [...packed, thing] : packed.filter((other) => other !== thing))}
							>
								{thing}
							</Checkbox>
						))}
					</div>
					<RadioGroup label="Getting there" defaultValue="train" orientation="horizontal">
						<Radio value="train">Train</Radio>
						<Radio value="bus">Bus</Radio>
						<Radio value="car">Car</Radio>
					</RadioGroup>
				</div>
			</Card>
		</div>
	);
}
