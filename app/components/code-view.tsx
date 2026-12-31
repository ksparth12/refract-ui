import { useState } from "react";
import type { DemoEntry } from "~/previews";
import { codeOf } from "~/previews/code";
import layout from "~/setup/layout.tsx?code";
import styles from "~/setup/styles.css?code";
import { Choice } from "./choice";
import { CopyButton } from "./copy-button";

/**
 * The files a component needs: its own, then the two that are set up once. A frame holds the file
 * names, and the code lies in it on a sheet of its own.
 */
export function CodeView({ entry }: { entry: DemoEntry }) {
	const [file, setFile] = useState<"component" | "layout" | "styles">("component");
	const { text, html } = { component: codeOf(entry.id), layout, styles }[file];
	const names = { component: `${entry.id}.tsx`, layout: "layout.tsx", styles: "styles.css" };
	return (
		<div className="flex size-full flex-col gap-1.5 rounded-[inherit] bg-frame p-1.5">
			<div className="flex shrink-0 items-center justify-between gap-3">
				<div className="min-w-0 overflow-x-auto rounded-xl [scrollbar-width:none]">
					<Choice bare label="File" value={file} options={names} onChange={setFile} />
				</div>
				<CopyButton key={text} text={text} label={`Copy ${names[file]}`} />
			</div>
			<pre
				key={`${entry.id} ${file}`}
				tabIndex={0}
				aria-label={names[file]}
				className="code focus-ring sheet min-h-0 flex-1 overflow-auto rounded-[10px] py-4 font-mono text-[13px]/6 -outline-offset-2"
			>
				<code dangerouslySetInnerHTML={{ __html: html }} />
			</pre>
		</div>
	);
}
