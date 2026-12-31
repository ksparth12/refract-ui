import { useState } from "react";
import { Choice } from "~/components/choice";
import { DOCS, docMeta } from "~/docs";
import { A, C, DemoStage, DocPage, Facts, File, Middle, P, Section, Stage, Terminal, useManager } from "~/docs/parts";
import plain from "~/docs/snippets/plain.ts?code";
import Room from "~/docs/snippets/use";
import use from "~/docs/snippets/use.tsx?code";
import { componentPath } from "~/previews";
import layout from "~/setup/layout.tsx?code";
import styles from "~/setup/styles.css?code";
import { ADDERS, RUNNERS, SITE, addCommand } from "~/site";
import { version } from "../../../packages/refract-ui/package.json";

const doc = DOCS.installation;
export const meta = () => docMeta(doc);

const FIRST = { switch: "Switch", slider: "Slider", "tab-bar": "Tab bar", "dropdown-menu": "Menu" };

export default function Installation() {
	const [manager, setManager] = useManager();
	const [first, setFirst] = useState<keyof typeof FIRST>("switch");
	const terminal = (command: string, live?: React.ReactNode) => <Terminal command={command} manager={manager} setManager={setManager} live={live} />;
	return (
		<DocPage doc={doc}>
			<Section title="What you need">
				<Facts
					items={[
						["React 19", "In any setup, such as Vite, Next.js or React Router."],
						["Tailwind CSS", "Only for the examples on this site. The library itself doesn't need it."],
						["A photo", "The glass needs something to bend. Put a photo in your public folder."],
					]}
				/>
			</Section>

			<Section title="1. Prepare your project">
				<P>
					Components are added with the shadcn CLI. If your project has no <C>components.json</C> yet, make one first:
				</P>
				{terminal(`${RUNNERS[manager]} shadcn@latest init -d`)}
			</Section>

			<Section title="2. Add a Liquid Glass component">
				<P>
					Pick one to start with. The command installs the library and writes the example you see to <C>components/glass/{first}.tsx</C>. That file is yours to change.
				</P>
				<div className="w-max max-w-full">
					<Choice label="Component" value={first} options={FIRST} onChange={setFirst} />
				</div>
				{terminal(addCommand(first, manager), <DemoStage id={first} className="h-[400px]" />)}
			</Section>

			<Section title="3. Add the styles">
				<P>Put the library's styles after Tailwind in your main CSS file.</P>
				<File name="styles.css" code={styles} />
			</Section>

			<Section title="4. Add the provider">
				<P>
					Put one <C>GlassProvider</C> around your app and give it your photo. It fills the background, and all glass inside bends it. You only do this once.
				</P>
				<File name="layout.tsx" code={layout} />
			</Section>

			<Section title="5. Use it">
				<P>
					Import any component from <C>refract-ui</C>. You don't have to add each one with the CLI: after the first, all of them are there. This is the file, and what it makes:
				</P>
				<File
					name="room.tsx"
					code={use}
					live={
						<Stage scene="ridges" className="h-[300px]">
							<Middle><Room /></Middle>
						</Stage>
					}
				/>
				<P>
					Next, choose the photo and the kind of glass in <A to={DOCS.glass.path}>The Liquid Glass effect</A>, or look at everything the <A to={componentPath("switch")}>switch</A> can do.
				</P>
			</Section>

			<Section title="Install without the shadcn CLI">
				<P>Install the library straight from this site, then follow steps 3 to 5.</P>
				{terminal(`${ADDERS[manager]} ${SITE}/refract-ui-${version}.tgz`)}
				<P>
					Don't install <C>refract-ui</C> from npm. That name belongs to another project there.
				</P>
			</Section>

			<Section title="Use it without Tailwind CSS">
				<P>Skip step 3 and import the styles in the file your app starts with.</P>
				<File name="main.tsx" code={plain} />
			</Section>

			<Section title="If something looks wrong">
				<Facts
					items={[
						["No glass, only plain text", "The styles are missing. Check that the file from step 3 is loaded by your app."],
						["Glass, but no photo", <>Open the address in <C>backdrop</C> in your browser. <C>/photo.jpg</C> means the file <C>public/photo.jpg</C>.</>],
						["The photo ends too early", <>The provider is as tall as its content. Give it a height, such as <C>className="min-h-dvh"</C>.</>],
						["The CLI stops and asks", <>It found no <C>components.json</C>. Do step 1 first.</>],
					]}
				/>
			</Section>
		</DocPage>
	);
}
