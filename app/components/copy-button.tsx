import { useEffect, useState } from "react";
import { countCopy } from "~/visits";
import { CheckIcon, CopyIcon } from "./icons";

/** Copies text, and says so for a moment. */
export function useCopy(text: string, onCopied?: () => void) {
	const [copied, setCopied] = useState<string>();
	useEffect(() => {
		if (copied === undefined) return;
		const timer = setTimeout(() => setCopied(undefined), 1500);
		return () => clearTimeout(timer);
	}, [copied]);
	const done = () => {
		setCopied(text);
		countCopy(text);
		onCopied?.();
	};
	return { copied: copied === text, copy: () => navigator.clipboard.writeText(text).then(done, () => {}) };
}

/** Two sheets that turn into a tick. */
export function CopyMark({ copied }: { copied: boolean }) {
	return (
		<>
			<CopyIcon className={`glide col-start-1 row-start-1 transition-[opacity,scale] ${copied ? "scale-50 opacity-0" : ""}`} />
			<CheckIcon className={`glide col-start-1 row-start-1 transition-[opacity,scale] ${copied ? "" : "scale-50 opacity-0"}`} />
		</>
	);
}

export function CopyButton({ text, label }: { text: string; label: string }) {
	const { copied, copy } = useCopy(text);
	return (
		<button type="button" aria-label={copied ? "Copied" : label} onClick={copy} className="button">
			<CopyMark copied={copied} />
		</button>
	);
}
