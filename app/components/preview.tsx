import { useRef, useState } from "react";
import { GlassProvider } from "refract-ui";
import { headingOf, type DemoEntry } from "~/previews";
import { useLook } from "~/routes/shell";
import { useScene } from "~/scenes";
import { PageHeader } from "./app-shell";
import { BackdropChoice } from "./backdrop";
import { Choice, LookChoices } from "./choice";
import { CodeView } from "./code-view";
import { Command } from "./command";
import { FollowNote } from "./follow-note";
import { ResetIcon } from "./icons";
import { SponsorLine } from "./sponsor-icons";
import { StarLoop, StarTag, useStarNote } from "./star-note";

/** The component live on a picture, or the code of what is shown, filling the page below its header. */
export function Preview({ entry }: { entry: DemoEntry }) {
	const { look, setLook, picked, pick } = useLook();
	const [view, setView] = useState<"preview" | "code">("preview");
	const [round, setRound] = useState(0);
	const { Demo, id } = entry;
	const picture = useRef<HTMLElement>(null);
	const { note, copied } = useStarNote(id, picture);
	const scene = picked[id] ?? entry.scene;
	const photo = useScene(scene, true);
	const live = view === "preview";

	return (
		<>
			<StarLoop note={note} />
			<PageHeader title={headingOf(entry)} about={entry.description} aside={<Command id={id} onCopied={copied} />}>
				<button type="button" aria-label="Reset preview" inert={!live} onClick={() => setRound(round + 1)} className={`button ${live ? "" : "opacity-40"}`}>
					<ResetIcon />
				</button>
				<Choice label="View" value={view} options={{ preview: "Preview", code: "Code" }} onChange={setView} />
			</PageHeader>
			<section ref={picture} aria-label="Preview" data-view={view} className="relative min-h-[560px] flex-1 lg:min-h-[500px] overflow-hidden rounded-2xl shadow-[0_12px_32px_-16px_rgb(20_20_50/0.35)]">
				{/* The component stays as it was left while its code covers it. Once covered it is hidden, or
				    the picture would show through the smoothed edge of the corners. */}
				<GlassProvider
					{...photo}
					material={look.material}
					overlays="area"
					inert={!live}
					className={`absolute inset-0 rounded-[inherit] ${live ? "" : "invisible transition-[visibility] delay-250"}`}
				>
					{/* The area and its picture stay where they are. Only what stands on them is new. */}
					<div key={`${id} ${round}`} className="demo h-full">
						<Demo />
					</div>
				</GlassProvider>
				<div inert={live} className={`glide absolute inset-0 z-10 rounded-[inherit] transition-opacity ${live ? "pointer-events-none opacity-0" : ""}`}>
					<div className={`glide size-full rounded-[inherit] transition-transform ${live ? "translate-y-2" : ""}`}>
						<CodeView entry={entry} />
					</div>
				</div>
				<span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] ring-1 ring-black/10 ring-inset dark:ring-white/10" />
			</section>
			<StarTag note={note} />
			<FollowNote id={id} picture={picture} />
			{/* On wide screens these are in the sidebar. */}
			<div className="flex flex-wrap gap-3 pt-4 lg:hidden">
				<LookChoices look={look} setLook={setLook} />
				<BackdropChoice scene={scene} setScene={(next) => pick(id, next)} />
			</div>
			<SponsorLine className="pt-6 lg:pt-4" />
		</>
	);
}
