import { ALargeSmall } from "lucide-react";
import { useState } from "react";
import { Button, Card, Popover, Segment, SegmentedControl, Slider } from "refract-ui";

export default function Preview() {
	const [size, setSize] = useState(17);
	const [font, setFont] = useState<string | null>("serif");
	return (
		<div className="flex h-full flex-col items-center p-5 pt-[8%]">
			<Card
				className="w-full max-w-md"
				heading="The clockmaker"
				description="Chapter one"
				actions={
					<Popover label="Text settings" trigger={<Button><ALargeSmall /> Text</Button>}>
						<div className="grid w-64 gap-5">
							<Slider label="Size" min={14} max={22} marks value={size} onValueChange={setSize} />
							<SegmentedControl label="Letters" value={font} onValueChange={setFont}>
								<Segment value="serif">Book</Segment>
								<Segment value="sans">Plain</Segment>
							</SegmentedControl>
						</div>
					</Popover>
				}
			>
				<p className={`leading-relaxed ${font === "serif" ? "font-serif" : "font-sans"}`} style={{ fontSize: size }}>
					Every clock in the shop told a different time, and she liked it that way. Somewhere, it was always four o’clock.
				</p>
			</Card>
		</div>
	);
}
