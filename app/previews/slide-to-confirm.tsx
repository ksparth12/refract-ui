import { useState } from "react";
import { Button, SlideToConfirm } from "refract-ui";

export default function Preview() {
	const [paid, setPaid] = useState(false);
	return (
		<div className="grid h-full place-content-center justify-items-center gap-5 p-5">
			<SlideToConfirm className="w-[min(340px,78vw)]!" label="Slide to pay €24" doneLabel="Paid" confirmed={paid} onConfirmedChange={setPaid} />
			<div className={`transition-opacity ${paid ? "" : "opacity-0"}`} inert={!paid}>
				<Button onClick={() => setPaid(false)}>Do it again</Button>
			</div>
		</div>
	);
}
