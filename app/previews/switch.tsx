import { useState } from "react";
import { Card, Switch } from "refract-ui";

export default function Preview() {
	const [quiet, setQuiet] = useState(false);
	return (
		<div className="grid h-full place-items-center p-5">
			<Card className="w-full max-w-xs" heading="Bedroom" description={quiet ? "Quiet until 7:00" : "20° and fresh air"}>
				<div className="grid gap-5">
					<Switch defaultChecked>Heating</Switch>
					<Switch defaultChecked>Open window at night</Switch>
					<Switch checked={quiet} onCheckedChange={setQuiet}>Quiet hours</Switch>
				</div>
			</Card>
		</div>
	);
}
