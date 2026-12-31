import { useState } from "react";
import { Button, Card, DatePicker } from "refract-ui";

export default function Preview() {
	const [when, setWhen] = useState<Date | null>(new Date(2027, 4, 14, 19, 30));
	const [booked, setBooked] = useState(false);
	const change = (next: Date | null) => {
		setWhen(next);
		setBooked(false);
	};
	return (
		<div className="flex h-full flex-col items-center p-5 pt-[12%]">
			<Card
				className="w-full max-w-sm"
				heading="Table for two"
				description="On the terrace, closed on Mondays"
				actions={<Button variant="prominent" disabled={!when || booked} onClick={() => setBooked(true)}>{booked ? "Booked" : "Book"}</Button>}
			>
				<DatePicker label="When" mode="datetime" minuteStep={15} isDateDisabled={(date) => date.getDay() === 1} value={when} onValueChange={change} />
			</Card>
		</div>
	);
}
