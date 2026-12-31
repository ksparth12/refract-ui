import { useState, type CSSProperties } from "react";
import { Button, Card, Checkbox, Slider, Switch } from "refract-ui";
import { Choice } from "~/components/choice";
import { DOCS, docMeta } from "~/docs";
import { C, Changing, DocPage, File, Middle, P, Pair, Section, Setting, Shown, Stage, type Line } from "~/docs/parts";
import { Settings } from "~/docs/settings";
import Trip from "~/docs/snippets/one";
import one from "~/docs/snippets/one.tsx?code";

const doc = DOCS.styling;
export const meta = () => docMeta(doc);

const COLORS = {
	blue: { name: "Blue" },
	green: { name: "Green", fill: "#1c7a45", words: "#0b4d2a", dark: "#9be8bb" },
	violet: { name: "Violet", fill: "#6a45c9", words: "#43249a", dark: "#cdbcff" },
	rust: { name: "Rust", fill: "#b04a12", words: "#7a2e05", dark: "#ffc4a3" },
} satisfies Record<string, { name: string; fill?: string; words?: string; dark?: string }>;
const CORNERS = { tight: "14px", round: "30px", rounder: "44px" };
const FONTS = { system: "", serif: "Georgia, serif", mono: "ui-monospace, monospace" };

type Color = keyof typeof COLORS;
type Corner = keyof typeof CORNERS;
type Font = keyof typeof FONTS;

/** Only what differs from the library's own look. */
function properties(color: Color, corner: Corner, font: Font): Record<string, string> {
	const { fill, words, dark } = COLORS[color] as { fill?: string; words?: string; dark?: string };
	return {
		...(fill && words && dark && { "--vitre-accent-fill": fill, "--vitre-accent": words, "--vitre-accent-dark": dark, "--vitre-switch-on": fill }),
		...(corner !== "round" && { "--vitre-radius": CORNERS[corner] }),
		...(font !== "system" && { "--vitre-font": FONTS[font] }),
	};
}

function css(set: Record<string, string>): Line[] {
	const entries = Object.entries(set);
	if (!entries.length) return [[["/* The library's own look. Choose something above. */", "quiet"]]];
	return [
		[[":root", "tag"], [" {", "quiet"]],
		...entries.map(([name, value]): Line => [["  "], [name, "attribute"], [": ", "quiet"], [value, "string"], [";", "quiet"]]),
		[["}", "quiet"]],
	];
}

function Example() {
	const [size, setSize] = useState(2);
	return (
		<div className="grid h-full place-items-center p-5">
			<Card className="w-full max-w-sm" heading="Your order" description="House blend, whole beans" actions={<><Button variant="prominent">Pay €{size * 9}</Button><Button>Later</Button></>}>
				<div className="grid gap-5">
					<Slider label="Bags" min={1} max={6} value={size} onValueChange={setSize} showValue />
					<Switch defaultChecked>Send every month</Switch>
					<Checkbox defaultChecked>Wrap it as a gift</Checkbox>
				</div>
			</Card>
		</div>
	);
}

const Order = () => (
	<Middle>
		<Card heading="House blend" className="w-64"><Button variant="prominent">Order now</Button></Card>
	</Middle>
);

export default function Styling() {
	const [color, setColor] = useState<Color>("green");
	const [corner, setCorner] = useState<Corner>("round");
	const [font, setFont] = useState<Font>("system");
	const set = properties(color, corner, font);
	return (
		<DocPage doc={doc}>
			<div className="flex flex-wrap items-start gap-x-8 gap-y-4 pb-4">
				<Setting label="Color">
					<Choice label="Color" value={color} options={{ blue: "Blue", green: "Green", violet: "Violet", rust: "Rust" }} onChange={setColor} />
				</Setting>
				<Setting label="Corners">
					<Choice label="Corners" value={corner} options={{ tight: "Tight", round: "Round", rounder: "Rounder" }} onChange={setCorner} />
				</Setting>
				<Setting label="Font">
					<Choice label="Font" value={font} options={{ system: "System", serif: "Serif", mono: "Mono" }} onChange={setFont} />
				</Setting>
			</div>
			<Changing
				name="styles.css"
				lines={css(set)}
				live={
					<Stage first scene="ridges" className="h-[460px]" style={set as CSSProperties}>
						<Example />
					</Stage>
				}
			/>

			<Section title="All CSS variables">
				<P>Choose what you want to change and try a value. The example shows which part it belongs to.</P>
				<Settings />
				<P>
					Set them on <C>:root</C> in your own CSS file for the whole app, or in the <C>style</C> of one <C>GlassProvider</C> for everything inside it. For another color in dark mode, use the same name with <C>-dark</C> at the end.
				</P>
			</Section>

			<Section title="Style one component with CSS or Tailwind">
				<P>
					Every component takes <C>className</C> and <C>style</C>. Your Tailwind classes win over the library's styles, and the glass follows a corner you set. A prominent button also takes any color as its <C>tint</C>.
				</P>
				<File
					name="trip.tsx"
					code={one}
					live={
						<Stage scene="boats" className="h-[300px]">
							<Middle><Trip /></Middle>
						</Stage>
					}
				/>
			</Section>

			<Section title="Keep text on glass readable">
				<Pair>
					<Shown title="Easy to read" about="White words on a color that is dark enough.">
						<Stage scene="leaves" className="h-[240px]" style={{ "--vitre-accent-fill": "#1c7a45" } as CSSProperties}><Order /></Stage>
					</Shown>
					<Shown title="Hard to read" about="The same words on a pale color almost disappear.">
						<Stage scene="leaves" className="h-[240px]" style={{ "--vitre-accent-fill": "#8fd6b0" } as CSSProperties}><Order /></Stage>
					</Shown>
				</Pair>
				<P>
					For words on the glass itself, choose a dark color in light mode and a pale one in dark mode. Try them on a bright and on a dark photo. On Clear glass all words are white, so <C>--vitre-accent</C> needs a pale color there in light mode too.
				</P>
			</Section>
		</DocPage>
	);
}
