import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { useState } from "react";
import { Button, ExpandingPanel, Slider } from "refract-ui";

const songs = ["Low tide", "Paper lanterns", "Night bus home"];
const minutes = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export default function Preview() {
	const [song, setSong] = useState(0);
	const [playing, setPlaying] = useState(true);
	const [at, setAt] = useState(74);
	const skip = (by: number) => {
		setSong((song + by + songs.length) % songs.length);
		setAt(0);
	};
	return (
		<div className="grid h-full place-items-center p-5">
			<ExpandingPanel
				label="Player"
				align="center"
				compact={<span className="flex items-center gap-2">{playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}{songs[song]}</span>}
			>
				<div className="grid gap-5 text-center">
					<div>
						<h3 className="text-xl font-semibold">{songs[song]}</h3>
						<p className="text-[15px]">The Slow Harbor</p>
					</div>
					<Slider aria-label="Position" max={215} value={at} onValueChange={setAt} formatValue={minutes} showValue />
					<div className="flex items-center justify-center gap-4">
						<Button shape="circle" size="large" aria-label="Previous" onClick={() => skip(-1)}><SkipBack fill="currentColor" /></Button>
						<Button shape="circle" size="large" variant="prominent" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)}>{playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}</Button>
						<Button shape="circle" size="large" aria-label="Next" onClick={() => skip(1)}><SkipForward fill="currentColor" /></Button>
					</div>
				</div>
			</ExpandingPanel>
		</div>
	);
}
