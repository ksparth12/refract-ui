import text from "../../../LICENSE?raw";
import { LICENSE, docMeta } from "~/docs";
import { DocPage, Facts, P, Section } from "~/docs/parts";

export const meta = () => docMeta(LICENSE);

/** The file's paragraphs. Its lines end where a terminal does, so they are joined again, except in lists. */
const PARAGRAPHS = text.trim().split(/\n{2,}/).map((part) => (/^(- |Copyright|Software:)/.test(part) ? part.replace(/\n {2}/g, " ") : part.trim().replace(/\n/g, " ")));

export default function License() {
	return (
		<DocPage doc={LICENSE}>
			<Section title="In short">
				<Facts
					items={[
						["Your websites and apps", "Yes, paid ones too. You don't have to show a credit."],
						["Work for clients", "Yes. You can charge for the website or app you build with it."],
						["Changing the examples", "Yes. What the command adds to your project is yours to change. The library itself comes ready built."],
						["Selling Refract UI", "No. Not the components or the glass engine, renamed, changed or as they are."],
						["Publishing it in a library, kit or template", <>Only for free, and with a credit in the README and on its website: “Uses Refract UI by Parth Sharma”, with a link to refractui.com.</>],
					]}
				/>
				<P>This is only a summary. The text below is what counts.</P>
			</Section>
			<Section title="Full license">
				<div className="rounded-[22px] bg-frame p-1.5">
					<div className="sheet grid gap-4 rounded-2xl p-5 font-mono text-[13px]/6 text-soft sm:p-6">
						{PARAGRAPHS.map((part, i) => (
							<p key={i} className={`break-words whitespace-pre-line ${/^(\d\. |Refract UI License$)/.test(part) ? "font-semibold text-ink not-first:pt-4" : ""}`}>{part}</p>
						))}
					</div>
				</div>
			</Section>
		</DocPage>
	);
}
