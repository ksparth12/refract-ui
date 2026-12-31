import { Bus } from "lucide-react";
import { BottomSheet, Button, Card } from "refract-ui";

const stops = [
	["Market square", "14:02"],
	["Old bridge", "14:09"],
	["Botanical garden", "14:15"],
	["River baths", "14:21"],
	["University", "14:26"],
	["Upper town", "14:34"],
	["Viewpoint", "14:41"],
] as const;

export default function Preview() {
	return (
		<div className="grid h-full place-items-center p-5">
			<Card
				className="w-full max-w-sm"
				heading="Line 12 to Viewpoint"
				description="From Market square"
				actions={
					<BottomSheet title="Line 12" description="39 minutes, 7 stops" detents={[0.45, 0.9]} trigger={<Button><Bus /> All stops</Button>}>
						<ol className="grid">
							{stops.map(([name, time]) => (
								<li key={name} className="flex justify-between border-b border-current/15 py-3.5 text-[17px] last:border-0">
									{name} <time>{time}</time>
								</li>
							))}
						</ol>
					</BottomSheet>
				}
			>
				<p className="text-[15px]"><b className="block text-5xl font-semibold tracking-tight">4 min</b> until the next one</p>
			</Card>
		</div>
	);
}
