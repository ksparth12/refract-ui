import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { Button, Card, Slider, Switch } from "refract-ui";
import { DOCS, LICENSE, docMeta } from "~/docs";
import { A, DemoStage, DocPage, Facts, P, Pair, Section, Shown, Stage } from "~/docs/parts";
import { DEMOS, ENTRIES, componentPath } from "~/previews";
import { loadScene } from "~/scenes";

const doc = DOCS.introduction;
export const meta = () => docMeta(doc);

function Example() {
	const [playing, setPlaying] = useState(false);
	const [volume, setVolume] = useState(60);
	return (
		<div className="grid h-full place-items-center p-5">
			<Card className="w-full max-w-sm" heading="Living room" description={playing ? "Playing Paper lanterns" : "Nothing is playing"}>
				<div className="grid gap-5">
					<Slider label="Volume" value={volume} onValueChange={setVolume} showValue />
					<Switch defaultChecked>Warm light</Switch>
					<div>
						<Button variant="prominent" onClick={() => setPlaying(!playing)}>
							{playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
							{playing ? "Pause" : "Play"}
						</Button>
					</div>
				</div>
			</Card>
		</div>
	);
}

export default function Introduction() {
	return (
		<DocPage doc={doc}>
			<Stage first scene="coast" className="h-[460px]">
				<Example />
			</Stage>
			<p className="pt-3 text-[13px] text-muted">This one is live. Drag the slider and hold the switch to see the glass.</p>

			<Section title="See the components move">
				<P>Press, drag and open them. Each one is the real component, and its page has the code.</P>
				<Pair>
					<Shown title="Tab bar" to={componentPath("tab-bar")} about="The chosen tab sits under a drop of glass. Drag it from one to the next.">
						<DemoStage id="tab-bar" className="h-[380px]" />
					</Shown>
					<Shown title="Expanding panel" to={componentPath("expanding-panel")} about="A small button that grows into a whole player.">
						<DemoStage id="expanding-panel" className="h-[380px]" />
					</Shown>
					<Shown title="Switch" to={componentPath("switch")} about="Hold the knob and it turns to glass.">
						<DemoStage id="switch" className="h-[380px]" />
					</Shown>
					<Shown title="Dropdown menu" to={componentPath("dropdown-menu")} about="It opens out of its button, with a second menu inside.">
						<DemoStage id="dropdown-menu" className="h-[380px]" />
					</Shown>
				</Pair>
			</Section>

			<Section title="What is in the library">
				<Facts
					items={[
						[`${ENTRIES.length} components`, "From buttons and sliders to menus, sheets and a date picker. Each has its own page with a live example and its code."],
						["Glass that bends", "The edges bend the picture behind them, like a lens. It is drawn live, so it follows every drag and every change of size."],
						["Regular and Clear", <>Two kinds of glass, in light and dark mode. <A to={DOCS.glass.path}>See the difference</A></>],
						["Your own look", <>Colors, corners and fonts are plain CSS properties. <A to={DOCS.styling.path}>Change them live</A></>],
						["Real controls", "Fields, switches and sliders are real form inputs. Everything can be used with the keyboard."],
						["Care for settings", "People who asked their device for less motion or less transparency get calmer, more solid components."],
					]}
				/>
			</Section>

			<Section title="How the Liquid Glass works">
				<P>
					You put one <strong className="font-medium text-ink">GlassProvider</strong> around your app and give it a photo. Every component inside bends the part of the photo that lies behind it.
				</P>
				<P>
					The page is complete before any script runs: until the glass is ready, and in browsers that can't draw it, each component is a softly blurred plate with the same size and layout.
				</P>
			</Section>

			<Section title="Common questions">
				<Facts
					items={[
						["Is it free?", <>Yes, for your own, your employer's and your clients' websites and apps. Only the library itself may not be sold. <A to={LICENSE.path}>Read the license</A></>],
						["Does it work with Next.js?", <>Yes, and with Vite, React Router or any other setup with React 19. Pages render on the server. <A to={DOCS.installation.path}>Install it</A></>],
						["Do I need Tailwind CSS?", "Only for the examples. The library brings its own styles and doesn't need it."],
						["Is this glassmorphism?", <>It goes further. Glassmorphism blurs what is behind it, Liquid Glass also bends it. <A to={DOCS.glass.path}>See how</A></>],
						["Which browsers can show it?", "Every browser with WebGL 2 draws the glass. In others, components are softly blurred plates that work the same."],
						["Is it made by Apple?", "No. Liquid Glass is what Apple calls its design since iOS 26. Refract UI is an independent project that brings a look like it to React."],
					]}
				/>
			</Section>

			<Section title={`All ${ENTRIES.length} Liquid Glass components`} id="all-components">
				<div className="grid gap-x-6 gap-y-8 pt-1 sm:grid-cols-2 lg:grid-cols-4">
					{DEMOS.map((group) => (
						<div key={group.title}>
							<h3 className="pb-2 text-xs font-medium text-muted">{group.title}</h3>
							<ul className="grid gap-1.5 text-[14px]">
								{group.items.map((item) => (
									<li key={item.id}>
										<Link prefetch="intent" to={componentPath(item.id)} onPointerEnter={() => loadScene(item.scene)} className="focus-ring rounded-sm font-medium underline-offset-4 hover:underline">
											{item.title}
										</Link>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</Section>
		</DocPage>
	);
}
