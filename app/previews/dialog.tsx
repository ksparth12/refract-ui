import { useState } from "react";
import { Button, Card, Dialog } from "refract-ui";

const photos = ["ridges", "maple", "coast"];

export default function Preview() {
	const [deleted, setDeleted] = useState(false);
	return (
		<div className="grid h-full place-items-center p-5">
			<Card
				className="w-full max-w-sm"
				heading={deleted ? "Album deleted" : "Four days outside"}
				description={deleted ? "Its photos stay in the trash for 30 days" : "86 photos, 4 films"}
				actions={
					deleted ? (
						<Button onClick={() => setDeleted(false)}>Bring back</Button>
					) : (
						<Dialog
							role="alertdialog"
							title="Delete this album?"
							description="All 86 photos and 4 films go to the trash."
							trigger={<Button tone="danger">Delete album</Button>}
							actions={({ close }) => (
								<>
									<Button size="large" onClick={close}>Keep it</Button>
									<Button size="large" variant="prominent" tone="danger" onClick={() => { close(); setDeleted(true); }}>Delete</Button>
								</>
							)}
						/>
					)
				}
			>
				{!deleted && (
					<div className="grid grid-cols-3 gap-2">
						{photos.map((photo) => <img key={photo} src={`/scenes/small/${photo}.webp`} alt="" className="aspect-square rounded-xl object-cover" />)}
					</div>
				)}
			</Card>
		</div>
	);
}
