import { CloudSun, Image, Mail, MessageCircle, Music } from "lucide-react";
import { useState } from "react";
import { Dock, DockItem } from "refract-ui";

const apps = [
	{ label: "Mail", color: "#0a6cdb", icon: <Mail /> },
	{ label: "Messages", color: "#1f9142", icon: <MessageCircle /> },
	{ label: "Photos", color: "#e0560b", icon: <Image /> },
	{ label: "Music", color: "#d6304c", icon: <Music /> },
	{ label: "Weather", color: "#2585ad", icon: <CloudSun /> },
];

export default function Preview() {
	const [open, setOpen] = useState("Photos");
	return (
		<div className="flex h-full items-end justify-center px-3 pb-10">
			<Dock label="Apps" className="max-sm:[--vitre-dock-size:42px]">
				{apps.map(({ label, color, icon }) => (
					<DockItem key={label} label={label} color={color} current={label === open} onClick={() => setOpen(label)}>
						{icon}
					</DockItem>
				))}
			</Dock>
		</div>
	);
}
