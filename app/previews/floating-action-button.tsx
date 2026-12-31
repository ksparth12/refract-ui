import { Camera, FileText, MapPin, Mic } from "lucide-react";
import { useState } from "react";
import { ActionButton, ActionItem } from "refract-ui";

const actions = [
	{ title: "Photo", icon: <Camera /> },
	{ title: "Voice note", icon: <Mic /> },
	{ title: "Document", icon: <FileText /> },
	{ title: "Place", icon: <MapPin /> },
];

export default function Preview() {
	const [added, setAdded] = useState("Nothing added yet");
	return (
		<div className="relative h-full">
			<p role="status" className="absolute top-5 left-5 rounded-full bg-black/55 px-4 py-2 text-[15px] font-medium text-white">{added}</p>
			<ActionButton label="Add something" className="absolute! right-8 bottom-8">
				{actions.map(({ title, icon }) => (
					<ActionItem key={title} icon={icon} onClick={() => setAdded(`${title} added`)}>
						{title}
					</ActionItem>
				))}
			</ActionButton>
		</div>
	);
}
