import { Footprints, Heart, Share } from "lucide-react";
import { useState } from "react";
import { Button, MenuItem, SplitButton } from "refract-ui";

export default function Preview() {
	const [walking, setWalking] = useState(false);
	const [sent, setSent] = useState("Send to phone");
	return (
		<div className="flex h-full flex-col items-center justify-center gap-6 p-5">
			<div className="flex items-center gap-4">
				<Button size="large" variant="prominent" tone={walking ? "danger" : "accent"} onClick={() => setWalking(!walking)}>
					<Footprints /> {walking ? "End walk" : "Start walk"}
				</Button>
				<Button size="large" shape="circle" aria-label="Favorite" defaultPressed><Heart /></Button>
				<Button size="large" shape="circle" aria-label="Share"><Share /></Button>
			</div>
			<SplitButton
				size="large"
				menuLabel="Other places to send it"
				onClick={() => setSent("Sent to phone")}
				menu={
					<>
						<MenuItem onSelect={() => setSent("Sent to watch")}>Send to watch</MenuItem>
						<MenuItem onSelect={() => setSent("Sent to car")}>Send to car</MenuItem>
					</>
				}
			>
				{sent}
			</SplitButton>
		</div>
	);
}
