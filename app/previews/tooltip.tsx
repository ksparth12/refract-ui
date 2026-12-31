import { Crop, Eraser, RotateCw, Sparkles } from "lucide-react";
import { Button, Toolbar, ToolbarGroup, Tooltip, TooltipGroup } from "refract-ui";

const tools = [
	{ name: "Crop", icon: <Crop /> },
	{ name: "Turn right", icon: <RotateCw /> },
	{ name: "Erase a spot", icon: <Eraser /> },
	{ name: "Improve colors", icon: <Sparkles /> },
];

export default function Preview() {
	return (
		<div className="grid h-full place-items-center p-5">
			<TooltipGroup delay={300}>
				<Toolbar label="Photo tools">
					<ToolbarGroup>
						{tools.map(({ name, icon }) => (
							<Tooltip key={name} content={name}>
								<Button variant="plain" size="large" shape="circle" aria-label={name}>{icon}</Button>
							</Tooltip>
						))}
					</ToolbarGroup>
				</Toolbar>
			</TooltipGroup>
		</div>
	);
}
