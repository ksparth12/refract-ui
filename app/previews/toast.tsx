import { Archive } from "lucide-react";
import { useState } from "react";
import { Button, Card, Toaster, toast } from "refract-ui";

export default function Preview() {
	const [archived, setArchived] = useState(false);
	const archive = () => {
		setArchived(true);
		toast({
			title: "Report archived",
			description: "You find it under Older",
			action: { label: "Undo", onClick: () => setArchived(false) },
		});
	};
	return (
		<div className="grid h-full place-items-center p-5">
			<Card
				className="w-full max-w-sm"
				heading="Garden report, June"
				description={archived ? "In the archive" : "12 pages, finished yesterday"}
				actions={
					<>
						<Button variant="prominent" onClick={() => toast({ title: "Report sent", description: "To everyone in the garden club", tone: "success" })}>Send</Button>
						<Button disabled={archived} onClick={archive}><Archive /> Archive</Button>
					</>
				}
			/>
			<Toaster />
		</div>
	);
}
