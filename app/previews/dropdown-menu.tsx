import { ChevronDown, Copy, Folder, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button, Menu, MenuCheckboxItem, MenuItem, MenuRadioGroup, MenuRadioItem, MenuSeparator, Submenu } from "refract-ui";

export default function Preview() {
	const [name, setName] = useState("Harbor at dawn");
	const [folder, setFolder] = useState<string | null>("Films");
	const [pinned, setPinned] = useState(true);
	return (
		<div className="flex h-full flex-col items-center p-5 pt-[14%]">
			{name ? (
				<Menu label={name} align="center" trigger={<Button size="large">{name} <ChevronDown /></Button>}>
					<MenuItem icon={<Copy />} shortcut="⌘D" onSelect={() => setName("Harbor at dawn, copy")}>Duplicate</MenuItem>
					<Submenu icon={<Folder />} label="Move to">
						<MenuRadioGroup label="Folder" value={folder} onValueChange={setFolder}>
							<MenuRadioItem value="Films">Films</MenuRadioItem>
							<MenuRadioItem value="Summer">Summer</MenuRadioItem>
							<MenuRadioItem value="Shared">Shared</MenuRadioItem>
						</MenuRadioGroup>
					</Submenu>
					<MenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>Keep at the top</MenuCheckboxItem>
					<MenuSeparator />
					<MenuItem icon={<Trash2 />} tone="danger" onSelect={() => setName("")}>Delete</MenuItem>
				</Menu>
			) : (
				<Button size="large" onClick={() => setName("Harbor at dawn")}>Undo delete</Button>
			)}
		</div>
	);
}
