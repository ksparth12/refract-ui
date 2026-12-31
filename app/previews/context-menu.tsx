import { Copy, Heart, Reply, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button, Card, ContextMenu, MenuItem, MenuSeparator } from "refract-ui";

export default function Preview() {
	const text = "We found the cabin. There is snow on the roof and the stove already works!";
	const [state, setState] = useState("Today, 16:20");
	const [liked, setLiked] = useState(false);
	const [gone, setGone] = useState(false);
	if (gone) return <div className="grid h-full place-items-center"><Button size="large" onClick={() => setGone(false)}>Bring the message back</Button></div>;
	return (
		<div className="grid h-full items-start justify-items-center p-5 pt-12 sm:items-center sm:pt-5">
			<ContextMenu
				label="Message"
				menu={
					<>
						<MenuItem icon={<Reply />} onSelect={() => setState("Writing a reply")}>Reply</MenuItem>
						<MenuItem icon={<Heart />} onSelect={() => setLiked(!liked)}>{liked ? "Take heart back" : "Send a heart"}</MenuItem>
						<MenuItem
							icon={<Copy />}
							onSelect={() => {
								navigator.clipboard?.writeText(text);
								setState("Copied");
							}}
						>
							Copy
						</MenuItem>
						<MenuSeparator />
						<MenuItem icon={<Trash2 />} tone="danger" onSelect={() => setGone(true)}>Delete</MenuItem>
					</>
				}
			>
				<Card className="w-full max-w-sm" tabIndex={0}>
					<p className="text-[17px] leading-snug">{text}</p>
					<p className="mt-3 flex items-center gap-2 text-[13px]"><span>{state}</span> {liked && <Heart className="size-4" fill="currentColor" aria-label="Liked" />}</p>
					<p className="mt-4 border-t border-current/15 pt-3 text-[15px] font-semibold">
						<span className="pointer-coarse:hidden">Right-click the message</span>
						<span className="hidden pointer-coarse:inline">Hold the message</span>
					</p>
				</Card>
			</ContextMenu>
		</div>
	);
}
