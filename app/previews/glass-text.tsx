import { CloudSun, Moon, Sun } from "lucide-react";
import { Card, DisplayText } from "refract-ui";

const hours = [
	{ time: "Now", icon: <Sun />, degrees: 21 },
	{ time: "17", icon: <Sun />, degrees: 20 },
	{ time: "18", icon: <CloudSun />, degrees: 18 },
	{ time: "19", icon: <CloudSun />, degrees: 16 },
	{ time: "20", icon: <Moon />, degrees: 14 },
];

export default function Preview() {
	return (
		<div className="flex h-full flex-col items-center justify-center gap-10 p-5">
			<DisplayText className="text-[150px] font-semibold sm:text-[260px]">21°</DisplayText>
			<Card className="w-full max-w-md" heading="Clear until evening">
				<ol className="flex justify-between">
					{hours.map(({ time, icon, degrees }) => (
						<li key={time} className="grid justify-items-center gap-2 text-[15px] font-medium">
							{time}
							{icon}
							{degrees}°
						</li>
					))}
				</ol>
			</Card>
		</div>
	);
}
