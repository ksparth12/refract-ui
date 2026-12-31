import { CalendarPlus, FilePlus, Moon, Search, Timer } from "lucide-react";
import { useState } from "react";
import { Button, Card, CommandGroup, CommandItem, CommandPalette } from "refract-ui";

export default function Preview() {
	const [open, setOpen] = useState(false);
	const [last, setLast] = useState("Nothing yet today");
	return (
		<div className="flex h-full flex-col items-center justify-center gap-4 p-5">
			<Card className="w-full max-w-sm" heading="Desk" description={last} actions={<Button onClick={() => setOpen(true)}><Search /> Run something <kbd className="font-sans max-sm:hidden">⌘K</kbd></Button>} />
			<CommandPalette open={open} onOpenChange={setOpen} placeholder="What do you want to do?">
				<CommandGroup label="New">
					<CommandItem icon={<FilePlus />} shortcut="⌘N" keywords={["write", "page"]} onSelect={() => setLast("Started a note")}>New note</CommandItem>
					<CommandItem icon={<CalendarPlus />} keywords={["calendar", "event"]} onSelect={() => setLast("Planned a meeting")}>New meeting</CommandItem>
				</CommandGroup>
				<CommandGroup label="Focus">
					<CommandItem icon={<Timer />} shortcut="⌘T" keywords={["clock", "pause"]} onSelect={() => setLast("Timer set for 25 minutes")}>Start a 25 minute timer</CommandItem>
					<CommandItem icon={<Moon />} keywords={["silent", "mute"]} onSelect={() => setLast("Messages are off")}>Turn messages off</CommandItem>
				</CommandGroup>
			</CommandPalette>
		</div>
	);
}
