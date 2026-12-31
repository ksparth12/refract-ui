import { AlignCenter, AlignLeft, Bold, Italic, Underline } from "lucide-react";
import { useState } from "react";
import { Button, Card, Toolbar, ToolbarGroup } from "refract-ui";

export default function Preview() {
	const [bold, setBold] = useState(false);
	const [italic, setItalic] = useState(true);
	const [line, setLine] = useState(false);
	const [center, setCenter] = useState(false);
	const look = [bold && "font-bold", italic && "italic", line && "underline", center && "text-center"].filter(Boolean).join(" ");
	return (
		<div className="flex h-full flex-col items-center justify-center gap-5 p-5">
			<Toolbar label="Text">
				<ToolbarGroup label="Style">
					<Button variant="plain" shape="circle" aria-label="Bold" pressed={bold} onPressedChange={setBold}><Bold /></Button>
					<Button variant="plain" shape="circle" aria-label="Italic" pressed={italic} onPressedChange={setItalic}><Italic /></Button>
					<Button variant="plain" shape="circle" aria-label="Underline" pressed={line} onPressedChange={setLine}><Underline /></Button>
				</ToolbarGroup>
				<ToolbarGroup label="Lines">
					<Button variant="plain" shape="circle" aria-label="At the start" pressed={!center} onPressedChange={() => setCenter(false)}><AlignLeft /></Button>
					<Button variant="plain" shape="circle" aria-label="In the middle" pressed={center} onPressedChange={() => setCenter(true)}><AlignCenter /></Button>
				</ToolbarGroup>
			</Toolbar>
			<Card className="w-full max-w-md" heading="Letter from the island">
				<p className={`text-[17px] leading-relaxed ${look}`}>
					The ferry came late again, and nobody minded. We sat on the warm stones, shared the last oranges and watched the lights go on across the water.
				</p>
			</Card>
		</div>
	);
}
