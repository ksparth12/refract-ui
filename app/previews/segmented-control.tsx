import { useState } from "react";
import { Card, Segment, SegmentedControl } from "refract-ui";

const steps = {
	Day: { total: "8,412", bars: [12, 30, 74, 48, 36, 88, 20] },
	Week: { total: "52,806", bars: [62, 48, 80, 55, 94, 70, 41] },
	Month: { total: "231,540", bars: [50, 66, 58, 84, 72, 90, 77] },
};

export default function Preview() {
	const [span, setSpan] = useState<string | null>("Week");
	const { total, bars } = steps[span as keyof typeof steps];
	return (
		<div className="grid h-full place-items-center p-5">
			<Card className="w-full max-w-sm">
				<div className="grid gap-6">
					<SegmentedControl label="Time span" value={span} onValueChange={setSpan}>
						{Object.keys(steps).map((name) => <Segment key={name} value={name}>{name}</Segment>)}
					</SegmentedControl>
					<p className="text-[15px]"><b className="block text-4xl font-semibold tracking-tight">{total}</b> steps</p>
					<div className="flex h-36 items-end gap-3 rounded-2xl p-3" style={{ background: "light-dark(#fffffff0, #1c1c1ff0)" }} aria-hidden="true">
						{bars.map((height, i) => (
							<span key={i} className="flex-1 rounded-md transition-[height] duration-300 motion-reduce:transition-none" style={{ height: `${height}%`, background: "light-dark(#1e8e3e, #3fcf62)" }} />
						))}
					</div>
				</div>
			</Card>
		</div>
	);
}
