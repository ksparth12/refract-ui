import { type FormEvent, useState } from "react";
import { Button, Card, TextArea, TextField } from "refract-ui";

export default function Preview() {
	const [email, setEmail] = useState("");
	const [state, setState] = useState<"new" | "wrong" | "sent">("new");
	const send = (event: FormEvent) => {
		event.preventDefault();
		setState(/.+@.+\..+/.test(email) ? "sent" : "wrong");
	};
	return (
		<form noValidate onSubmit={send} className="grid h-full place-items-center p-5">
			<Card className="w-full max-w-sm" heading="Ask the pottery studio" actions={<Button type="submit" variant="prominent">{state === "sent" ? "Sent" : "Send"}</Button>}>
				<div className="grid gap-5">
					<TextField
						label="Email"
						type="email"
						autoComplete="email"
						placeholder="you@example.com"
						help="Only used to answer you"
						error={state === "wrong" ? "Enter a full address, like you@example.com" : undefined}
						value={email}
						onValueChange={(next) => {
							setEmail(next);
							setState("new");
						}}
					/>
					<TextArea label="Question" minRows={2} maxRows={5} defaultValue="Is there a free wheel on Saturday morning?" />
				</div>
			</Card>
		</form>
	);
}
