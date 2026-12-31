import { Bookmark, Images, MapPin } from "lucide-react";
import { useState } from "react";
import { Button, Card, Dialog, GlassProvider, Segment, SegmentedControl, Slider, TabBar, TabBarItem } from "refract-ui";
import { BackdropChoice } from "~/components/backdrop";
import { Choice } from "~/components/choice";
import { DOCS, docMeta } from "~/docs";
import { C, Changing, DocPage, Facts, File, Middle, P, Pair, Section, Setting, Shown, Stage, type Line } from "~/docs/parts";
import areas from "~/docs/snippets/areas.tsx?code";
import Player from "~/docs/snippets/material";
import material from "~/docs/snippets/material.tsx?code";
import { SCENES, SCENE_IDS, smallPath, type SceneId } from "~/scenes";

const doc = DOCS.glass;
export const meta = () => docMeta(doc);

type Kind = "regular" | "clear";
type Theme = "auto" | "light" | "dark";

const attribute = (name: string, value: string): Line => [[name, "attribute"], ["=", "quiet"], [`"${value}"`, "string"]];

/** What is chosen, as code. What is the same without saying it is left out. */
function provider(scene: SceneId, kind: Kind, theme: Theme): Line[] {
	const attributes = [
		attribute("backdrop", `/${scene}.jpg`),
		...(kind === "clear" ? [attribute("material", kind)] : []),
		...(theme === "auto" ? [] : [attribute("theme", theme)]),
	];
	return [
		[["<", "quiet"], ["GlassProvider", "tag"], ...attributes.flatMap((one): Line => [[" "], ...one]), [">", "quiet"]],
		[["  {children}"]],
		[["</", "quiet"], ["GlassProvider", "tag"], [">", "quiet"]],
	];
}

function Walk() {
	const [when, setWhen] = useState<string | null>("Today");
	return (
		<div className="grid h-full place-items-center p-5">
			<Card className="w-full max-w-sm" heading="Harbor walk" description="5 kilometers, mostly flat" actions={<><Button variant="prominent">Start</Button><Button>Share</Button></>}>
				<div className="grid gap-5">
					<SegmentedControl label="When" value={when} onValueChange={setWhen}>
						{["Today", "Tomorrow", "Sunday"].map((day) => <Segment key={day} value={day}>{day}</Segment>)}
					</SegmentedControl>
					<Slider label="Pace" defaultValue={45} />
				</div>
			</Card>
		</div>
	);
}

function Song() {
	return (
		<Middle>
			<Card heading="Paper lanterns" description="The Slow Harbor" className="w-72">
				<Slider label="Volume" defaultValue={55} showValue />
			</Card>
		</Middle>
	);
}

const Trip = ({ title, about }: { title: string; about: string }) => (
	<Dialog title={title} description={about} trigger={<Button size="large">Open</Button>} actions={({ close }) => <Button onClick={close}>Close</Button>} />
);

/** Glass over ordinary content that scrolls under it. */
function OverPage() {
	const [page, setPage] = useState<string | null>("photos");
	return (
		<div className="sheet relative h-[380px] overflow-hidden rounded-[22px]">
			<div tabIndex={0} role="region" aria-label="Pictures" className="focus-ring grid h-full grid-cols-2 gap-2 overflow-y-auto rounded-[inherit] p-2 pb-24 sm:grid-cols-3">
				{SCENE_IDS.map((id) => <img key={id} src={smallPath(id)} alt={SCENES[id]} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />)}
			</div>
			<GlassProvider className="pointer-events-none absolute inset-x-4 bottom-4 grid justify-items-center">
				<TabBar label="Album" value={page} onValueChange={setPage} className="pointer-events-auto">
					<TabBarItem value="photos" icon={<Images />}>Photos</TabBarItem>
					<TabBarItem value="saved" icon={<Bookmark />}>Saved</TabBarItem>
					<TabBarItem value="places" icon={<MapPin />}>Places</TabBarItem>
				</TabBar>
			</GlassProvider>
		</div>
	);
}

export default function Glass() {
	const [scene, setScene] = useState<SceneId>("koi");
	const [kind, setKind] = useState<Kind>("regular");
	const [theme, setTheme] = useState<Theme>("auto");
	return (
		<DocPage doc={doc}>
			<div className="flex flex-wrap items-start gap-x-8 gap-y-4 pb-4">
				<Setting label="Material">
					<Choice label="Material" value={kind} options={{ regular: "Regular", clear: "Clear" }} onChange={setKind} />
				</Setting>
				<Setting label="Theme">
					<Choice label="Theme" value={theme} options={{ auto: "Auto", light: "Light", dark: "Dark" }} onChange={setTheme} />
				</Setting>
				<Setting label="Photo">
					<div className="w-[240px]">
						<BackdropChoice scene={scene} setScene={setScene} />
					</div>
				</Setting>
			</div>
			<Changing
				name="layout.tsx"
				lines={provider(scene, kind, theme)}
				live={
					<Stage first scene={scene} material={kind} theme={theme} className="h-[440px]">
						<Walk />
					</Stage>
				}
			/>

			<Section title="Regular or clear Liquid Glass">
				<Pair>
					<Shown title="Regular" about="Frosted and calm. Text stays easy to read on any photo, so use it for almost everything.">
						<Stage scene="stairs" material="regular" className="h-[320px]"><Song /></Stage>
					</Shown>
					<Shown title="Clear" about="Nearly see-through, with white text. Use it for a few large controls on a photo that should stay in view.">
						<Stage scene="stairs" material="clear" className="h-[320px]"><Song /></Stage>
					</Shown>
				</Pair>
				<P>
					The provider decides for everything inside it. A single component can differ with its own <C>material</C>. Here the card is Regular and the button is Clear:
				</P>
				<File
					name="player.tsx"
					code={material}
					live={
						<Stage scene="wave" className="h-[300px]">
							<Middle><Player /></Middle>
						</Stage>
					}
				/>
			</Section>

			<Section title="Light and dark mode">
				<Pair>
					<Shown title="Light" about="Bright glass with dark text.">
						<Stage scene="maple" theme="light" className="h-[320px]"><Song /></Stage>
					</Shown>
					<Shown title="Dark" about="Smoky glass with light text.">
						<Stage scene="maple" theme="dark" className="h-[320px]"><Song /></Stage>
					</Shown>
				</Pair>
				<P>
					The glass follows your page by itself. It looks for a <C>dark</C> class or <C>data-theme="dark"</C> on an element around it, and otherwise for the page's own <C>color-scheme</C>. Set <C>theme</C> to <C>light</C> or <C>dark</C> to keep one of them.
				</P>
			</Section>

			<Section title="The photo behind the glass">
				<P>
					<C>backdrop</C> is the address of the picture behind everything. Give it a new one and the old one fades over to it, with the glass following along. If the photo is on another site, that site has to allow it, and you add <C>backdropCrossOrigin="anonymous"</C>.
				</P>
			</Section>

			<Section title="Liquid Glass over a normal page">
				<P>
					Leave <C>backdrop</C> out and the glass lies over your page itself. Scroll the pictures below: they are normal page content, and the bar floats over them.
				</P>
				<OverPage />
			</Section>

			<Section title="More than one photo">
				<P>
					Use one provider for each photo. With <C>overlays="area"</C>, dialogs, menus and sheets stay inside their own photo. Give such an area a fixed height. Open both:
				</P>
				<File
					name="trips.tsx"
					code={areas}
					live={
						<div className="grid gap-1.5 sm:grid-cols-2">
							<Stage scene="coast" className="h-80"><Middle><Trip title="Coast road" about="42 kilometers by the sea" /></Middle></Stage>
							<Stage scene="maple" className="h-80"><Middle><Trip title="Red maple" about="Best in late October" /></Middle></Stage>
						</div>
					}
				/>
			</Section>

			<Section title="Liquid Glass or glassmorphism">
				<P>
					Glassmorphism is a see-through panel that blurs what is behind it. CSS can do that alone, with <C>backdrop-filter</C>. Liquid Glass also bends the picture at its edges, like a lens, and moves when you touch it.
				</P>
				<P>
					CSS has no simple way to bend a picture that works in every browser. So Refract UI draws the glass with WebGL 2. Where that is missing, it falls back to a soft blur.
				</P>
			</Section>

			<Section title="Accessibility and older browsers">
				<Facts
					items={[
						["Glass on glass", "Inside a card, menu or panel, buttons and other small controls turn flat, so glass never lies on glass."],
						["Less transparency", "For people who chose this on their device, the glass turns nearly solid."],
						["Less motion", "For people who chose this, everything changes at once instead of moving."],
						["Older browsers", "Where the glass can't be drawn, components become softly blurred plates with the same layout."],
					]}
				/>
			</Section>
		</DocPage>
	);
}
