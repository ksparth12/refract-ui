import { useState } from "react";
// Each project's own logo, unchanged. Yarn's is under CC BY 4.0 (github.com/yarnpkg/assets).
import bun from "~/managers/bun.svg";
import npm from "~/managers/npm.svg";
import pnpm from "~/managers/pnpm.svg";
import yarn from "~/managers/yarn.svg";
import { addCommand, shortName, type PackageManager } from "~/site";
import { Choice } from "./choice";
import { CopyMark, useCopy } from "./copy-button";

/**
 * Copies the command that adds a component, for the reader's package manager. It shows only the
 * component's short name and is as wide as that. Without the room, a long name fades out at its end.
 */
export function Command({ id, onCopied }: { id: string; onCopied?: () => void }) {
	const [manager, setManager] = useState<PackageManager>("npm");
	const command = addCommand(id, manager);
	const { copied, copy } = useCopy(command, onCopied);
	return (
		<div data-command className="well flex h-10 w-max max-w-full items-center rounded-xl">
			<div className="shrink-0 pl-1">
				<Choice
					bare
					label="Package manager"
					value={manager}
					options={{ npm: "npm", pnpm: "pnpm", yarn: "Yarn", bun: "Bun" }}
					icons={{ npm, pnpm, yarn, bun }}
					onChange={setManager}
				/>
			</div>
			<span aria-hidden="true" className="ml-1.5 h-4 w-px shrink-0 bg-line" />
			<button
				type="button"
				title={command}
				aria-label={copied ? "Copied" : `Copy the command that adds ${shortName(id)}`}
				onClick={copy}
				className="group focus-ring flex h-full min-w-0 flex-1 items-center rounded-xl pr-1 pl-3 text-left"
			>
				<span className="min-w-0 flex-1 overflow-hidden font-mono text-xs whitespace-nowrap [mask-image:linear-gradient(to_left,transparent,black_12px)]">
					<span key={id} className="inline-block animate-[arrive_0.3s_cubic-bezier(0.22,1,0.36,1)] pr-3 motion-reduce:animate-none">
						<span className="text-muted">@refract/</span>
						<span className="font-medium text-ink">{id}</span>
					</span>
				</span>
				<span className="button group-hover:bg-(--raised-hover) group-hover:text-ink group-active:scale-[0.96]">
					<CopyMark copied={copied} />
				</span>
			</button>
		</div>
	);
}
