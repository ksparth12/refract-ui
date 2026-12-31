import { GlassProvider, type GlassProviderProps } from "refract-ui";
import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { PageHeader } from "~/components/app-shell";
import { Choice } from "~/components/choice";
import { CopyButton } from "~/components/copy-button";
import { ArrowIcon } from "~/components/icons";
import bun from "~/managers/bun.svg";
import npm from "~/managers/npm.svg";
import pnpm from "~/managers/pnpm.svg";
import yarn from "~/managers/yarn.svg";
import { ALL_PATH, ENTRIES, componentPath, findEntry } from "~/previews";
import { loadScene, smallPath, useScene, type SceneId } from "~/scenes";
import type { PackageManager } from "~/site";
import type { Code } from "../../plugins/code";
import { DOC_LIST, type DocEntry } from "./index";

/** A page of the docs: its title, what is on it, and where to go from there. */
export function DocPage({ doc, children }: { doc: DocEntry; children: ReactNode }) {
	const at = DOC_LIST.indexOf(doc);
	const last = DOC_LIST[at - 1];
	const next = DOC_LIST[at + 1];
	const first = ENTRIES[0]!;
	return (
		<main className="mx-auto w-full max-w-[920px] pb-16">
			<PageHeader large title={doc.heading} about={doc.about} />
			<article key={doc.path}>
				{children}
			</article>
			<nav aria-label="More docs" className="mt-20 grid justify-items-start gap-5">
				{next ? (
					<Onward to={next.path} scene={next.scene} title={next.title} invite={next.invite} />
				) : (
					<Onward to={ALL_PATH} scene={first.scene} title="Explore the components" invite={`All ${ENTRIES.length} of them on one page, each live on its own with its code`} />
				)}
				{last && (
					<Link prefetch="intent" to={last.path} className="group focus-ring flex items-center gap-2 rounded-md text-[14px] font-medium text-muted transition-colors hover:text-ink">
						<ArrowIcon className="glide rotate-180 transition-[translate] group-hover:-translate-x-0.5 motion-reduce:transition-none" />
						Back to {last.title}
					</Link>
				)}
			</nav>
		</main>
	);
}

/** The one next step: its picture, its name and what it is good for. */
const Onward = ({ to, scene, title, invite }: { to: string; scene: SceneId; title: string; invite: string }) => (
	<Link prefetch="intent" to={to} onPointerEnter={() => loadScene(scene)} className="group focus-ring raised glide flex w-full items-center gap-4 rounded-[22px] p-2 pr-5 transition-[scale] active:scale-[0.995] sm:gap-5">
		<span className="h-[72px] w-24 shrink-0 overflow-hidden rounded-2xl sm:w-32">
			<img src={smallPath(scene)} alt="" loading="lazy" className="glide size-full object-cover transition-[scale] duration-300 group-hover:scale-105 motion-reduce:transition-none" />
		</span>
		<span className="min-w-0 flex-1">
			<span className="block text-[17px]/6 font-semibold tracking-tight">{title}</span>
			<span className="block pt-0.5 text-[14px]/5 text-pretty text-muted">{invite}</span>
		</span>
		<ArrowIcon width={20} height={20} className="glide shrink-0 text-muted transition-[translate,color] group-hover:translate-x-1 group-hover:text-ink motion-reduce:transition-none" />
	</Link>
);

const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function Section({ title, id = slug(title), children }: { title: string; /** For a title that changes, so that links to it last. */ id?: string; children: ReactNode }) {
	return (
		<section aria-labelledby={id} className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-4 first:mt-2">
			<h2 id={id} className="scroll-mt-20 text-[22px]/7 font-semibold tracking-tight text-balance">
				<a href={`#${id}`} className="group focus-ring rounded-md">
					{title}
					<span aria-hidden="true" className="pl-2 font-normal text-muted opacity-0 transition-opacity group-hover:opacity-100">#</span>
				</a>
			</h2>
			{children}
		</section>
	);
}

export const P = ({ children }: { children: ReactNode }) => <p className="max-w-[640px] text-[15px]/6 text-pretty text-soft">{children}</p>;

/** A name from the code inside a sentence. */
export const C = ({ children }: { children: ReactNode }) => <code className="rounded-md bg-well px-1.5 py-0.5 font-mono text-[0.86em] break-words text-ink">{children}</code>;

export const A = ({ to, children }: { to: string; children: ReactNode }) => (
	<Link prefetch="intent" to={to} className="focus-ring rounded-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-current">
		{children}
	</Link>
);

/** What code lies in: a frame that holds its name and the button to copy it, and a sheet. */
function Frame({ head, copy, label, live, children }: { head: ReactNode; copy: string; label: string; /** What the code makes, above it. */ live?: ReactNode; children: ReactNode }) {
	return (
		<div className="grid grid-cols-[minmax(0,1fr)] gap-1.5 rounded-[22px] bg-frame p-1.5">
			{live}
			<div className="flex items-center justify-between gap-3">
				{head}
				<CopyButton key={copy} text={copy} label={label} />
			</div>
			<pre tabIndex={0} aria-label={label.replace(/^Copy /, "")} className="code focus-ring sheet overflow-x-auto rounded-2xl py-3.5 font-mono text-[13px]/6 -outline-offset-2">
				{children}
			</pre>
		</div>
	);
}

const FileName = ({ children }: { children: ReactNode }) => <span className="truncate pl-2.5 text-[13px] font-medium text-muted">{children}</span>;

/** A file, colored when the site is built. */
export const File = ({ name, code, live }: { name: string; code: Code; live?: ReactNode }) => (
	<Frame live={live} head={<FileName>{name}</FileName>} copy={code.text} label={`Copy ${name}`}>
		<code dangerouslySetInnerHTML={{ __html: code.html }} />
	</Frame>
);

type Color = "text" | "quiet" | "keyword" | "string" | "number" | "function" | "tag" | "attribute";
/** Words of one line, each with its color. */
export type Line = [text: string, color?: Color][];

/** Code that changes with what is chosen on the page. */
export const Changing = ({ name, lines, live }: { name: string; lines: Line[]; live?: ReactNode }) => (
	<Frame live={live} head={<FileName>{name}</FileName>} copy={lines.map((line) => line.map(([text]) => text).join("")).join("\n")} label={`Copy ${name}`}>
		<code>
			{lines.map((line, i) => (
				<span key={i} className="line">
					{line.map(([text, color = "text"], j) => (
						<span key={j} style={{ color: `var(--code-${color})` }}>{text}</span>
					))}
					{"\n"}
				</span>
			))}
		</code>
	</Frame>
);

/** A command for the terminal. All of them on a page follow one package manager. */
export function Terminal({ command, manager, setManager, live }: { command: string; live?: ReactNode; manager: PackageManager; setManager: (manager: PackageManager) => void }) {
	return (
		<Frame
			live={live}
			head={
				<Choice
					bare
					label="Package manager"
					value={manager}
					options={{ npm: "npm", pnpm: "pnpm", yarn: "Yarn", bun: "Bun" }}
					icons={{ npm, pnpm, yarn, bun }}
					onChange={setManager}
				/>
			}
			copy={command}
			label="Copy the command"
		>
			<code className="!pl-4">{command}</code>
		</Frame>
	);
}

/** Live components on a picture. What opens in it stays in it. */
export function Stage({ scene, className = "h-[420px]", style, first = false, children, ...rest }: GlassProviderProps & { scene: SceneId; /** On the first screen of its page. */ first?: boolean }) {
	const area = useRef<HTMLDivElement>(null);
	const photo = useScene(scene, first, area);
	return (
		<div ref={area} className="relative overflow-hidden rounded-2xl shadow-[0_12px_32px_-16px_rgb(20_20_50/0.35)]">
			<GlassProvider {...rest} backdrop={photo.backdrop} style={{ ...photo.style, ...style }} overlays="area" className={`rounded-[inherit] ${className}`}>
				{children}
			</GlassProvider>
			<span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] ring-1 ring-black/10 ring-inset dark:ring-white/10" />
		</div>
	);
}

/** Puts a small piece in the middle of a stage. */
export const Middle = ({ children }: { children: ReactNode }) => <div className="grid h-full place-content-center place-items-center gap-4 p-5">{children}</div>;

/** The example from a component's own page. */
export function DemoStage({ id, className, scene }: { id: string; className?: string; /** Another picture than its own. */ scene?: SceneId }) {
	const { Demo, scene: own } = findEntry(id)!;
	return (
		<Stage scene={scene ?? own} className={className}>
			<div key={id} className="h-full animate-[fade-in_0.3s_ease-out] motion-reduce:animate-none">
				<Demo />
			</div>
		</Stage>
	);
}

/** Two or more examples beside each other. */
export const Pair = ({ children }: { children: ReactNode }) => <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2">{children}</div>;

/** An example with its name and a line about it below. */
export const Shown = ({ title, about, to, children }: { title: string; about: ReactNode; to?: string; children: ReactNode }) => (
	<div className="grid grid-cols-[minmax(0,1fr)] content-start">
		{children}
		<h3 className="px-1 pt-3 text-[15px]/6 font-semibold">
			{to ? <Link prefetch="intent" to={to} className="focus-ring rounded-sm underline-offset-4 hover:underline">{title}</Link> : title}
		</h3>
		<p className="px-1 text-[14px]/6 text-pretty text-soft">{about}</p>
	</div>
);

/** Names and what they do. */
export const Facts = ({ items }: { items: [name: ReactNode, what: ReactNode][] }) => (
	<dl className="divide-y divide-line border-y border-line text-[14px]/6">
		{items.map(([name, what], i) => (
			<div key={i} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[240px_minmax(0,1fr)]">
				<dt className="font-medium">{name}</dt>
				<dd className="text-pretty text-soft">{what}</dd>
			</div>
		))}
	</dl>
);

/** A setting above a live example. */
export const Setting = ({ label, children }: { label: string; children: ReactNode }) => (
	<div data-control className="grid justify-items-start gap-2">
		<p className="text-xs font-medium text-muted">{label}</p>
		{children}
	</div>
);

export const useManager = () => useState<PackageManager>("npm");
