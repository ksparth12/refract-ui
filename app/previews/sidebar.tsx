import { FileText, Inbox, PanelLeft, Send, Star } from "lucide-react";
import { useState } from "react";
import { Button, Card, Sidebar, SidebarGroup, SidebarItem, useSidebar } from "refract-ui";

const boxes = [
	{ name: "Inbox", icon: <Inbox />, count: 3, letters: ["The boat is ready", "Keys for the studio", "Photos from Sunday"] },
	{ name: "Starred", icon: <Star />, letters: ["Recipe for plum cake", "Your garden plan"] },
	{ name: "Sent", icon: <Send />, letters: ["Yes, Friday works", "Thank you for the books"] },
	{ name: "Drafts", icon: <FileText />, count: 1, letters: ["About the summer house"] },
];

export default function Preview() {
	const sidebar = useSidebar();
	const [open, setOpen] = useState("Inbox");
	const { letters } = boxes.find(({ name }) => name === open)!;
	return (
		<div className="flex h-full gap-4 p-4">
			<Sidebar label="Mailboxes" {...sidebar.props}>
				<SidebarGroup label="Mail">
					{boxes.map(({ name, icon, count }) => (
						<SidebarItem key={name} icon={icon} badge={count} current={name === open} onClick={() => setOpen(name)}>{name}</SidebarItem>
					))}
				</SidebarGroup>
			</Sidebar>
			<div className="grid flex-1 content-start justify-items-start gap-4">
				<Button size="large" shape="circle" aria-label="Mailboxes" aria-expanded={sidebar.open} onClick={sidebar.toggle}><PanelLeft /></Button>
				<Card className="w-full" heading={open}>
					<ul className="grid gap-4 text-[17px]">
						{letters.map((letter) => <li key={letter}>{letter}</li>)}
					</ul>
				</Card>
			</div>
		</div>
	);
}
