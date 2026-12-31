import { Bookmark, Compass, House, User } from "lucide-react";
import { useState } from "react";
import { Card, TabBar, TabBarItem } from "refract-ui";

const pages = {
	home: { name: "Home", icon: <House fill="currentColor" />, title: "Good morning", text: "Low clouds until ten, then a clear walk to the lighthouse." },
	explore: { name: "Explore", icon: <Compass />, title: "Near you", text: "Four paths start less than two kilometers from here." },
	saved: { name: "Saved", icon: <Bookmark fill="currentColor" />, title: "For later", text: "Ridge loop, North beach and two more are waiting." },
	you: { name: "You", icon: <User fill="currentColor" />, title: "This year", text: "38 walks and 412 kilometers. June was the best month." },
};

export default function Preview() {
	const [page, setPage] = useState<string | null>("home");
	const { title, text } = pages[page as keyof typeof pages];
	return (
		<div className="flex h-full flex-col items-center p-5">
			<div className="grid w-full flex-1 place-items-center">
				<Card className="w-full max-w-xs" heading={title}><p className="text-[15px]">{text}</p></Card>
			</div>
			<TabBar label="Main" value={page} onValueChange={setPage}>
				{Object.entries(pages).map(([id, { name, icon }]) => (
					<TabBarItem key={id} value={id} icon={icon}>{name}</TabBarItem>
				))}
			</TabBar>
		</div>
	);
}
