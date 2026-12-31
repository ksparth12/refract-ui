import { useEffect, useState } from "react";
import { Button, Card, Progress } from "refract-ui";

const TOTAL = 214;

export default function Preview() {
	const [copied, setCopied] = useState(96);
	const [running, setRunning] = useState(true);
	const done = copied === TOTAL;

	useEffect(() => {
		if (!running || done) return;
		const timer = setInterval(() => setCopied((now) => Math.min(TOTAL, now + 3)), 400);
		return () => clearInterval(timer);
	}, [running, done]);

	return (
		<div className="grid h-full place-items-center p-5">
			<Card
				className="w-full max-w-sm"
				heading={done ? "All photos are safe" : "Copying your photos"}
				description="From the camera to this computer"
				actions={
					done
						? <Button onClick={() => setCopied(0)}>Copy again</Button>
						: <Button onClick={() => setRunning(!running)}>{running ? "Pause" : "Go on"}</Button>
				}
			>
				<Progress label="Copied" value={copied} max={TOTAL} showValue formatValue={(value, max) => `${value} of ${max}`} />
			</Card>
		</div>
	);
}
