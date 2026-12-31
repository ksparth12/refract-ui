import { Check, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CodeField } from "refract-ui";

const RIGHT = "120803";

export default function Preview() {
	const [code, setCode] = useState("");
	const [status, setStatus] = useState<"accepted" | "rejected">();

	// Your server would check the code. Here it takes a moment too.
	useEffect(() => {
		if (code.length < 6) return;
		const wait = setTimeout(() => setStatus(code === RIGHT ? "accepted" : "rejected"), 700);
		return () => clearTimeout(wait);
	}, [code]);

	const change = (next: string) => {
		setCode(next);
		setStatus(undefined);
	};
	return (
		<div className="grid h-full place-content-center justify-items-center gap-5 p-5">
			<div className="w-[min(362px,82vw)]">
				<CodeField aria-label="Code from the message" value={code} onValueChange={change} status={status} />
			</div>
			<div className="flex items-center gap-2 rounded-full bg-black/55 px-4 py-2 text-[15px] font-medium text-white">
				<p role="status" className="flex items-center gap-2">
					{status === "accepted" && <Check className="size-4" strokeWidth={3} />}
					{status === "rejected" && <X className="size-4" strokeWidth={3} />}
					{status === "accepted" ? "Code accepted" : status === "rejected" ? `Wrong code. Try ${RIGHT}` : code.length === 6 ? "Checking…" : `Hint: the code is ${RIGHT}`}
				</p>
				{status === "accepted" && <button type="button" className="underline underline-offset-4" onClick={() => change("")}>Start over</button>}
			</div>
		</div>
	);
}
