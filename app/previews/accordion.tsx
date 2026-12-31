import { DoorOpen, KeyRound, Wifi } from "lucide-react";
import { Accordion, AccordionItem } from "refract-ui";

export default function Preview() {
	return (
		<div className="grid h-full place-items-center p-5">
			<Accordion defaultValue="key" className="w-full max-w-md">
				<AccordionItem value="key" icon={<KeyRound />} heading="Getting in">
					The key is in the small box by the blue door. You get the code on the morning you arrive.
				</AccordionItem>
				<AccordionItem value="wifi" icon={<Wifi />} heading="Wi-Fi">
					The network is called Cliff House. The password is on the card next to the kettle.
				</AccordionItem>
				<AccordionItem value="leave" icon={<DoorOpen />} heading="Leaving">
					Please go before 11:00, close the windows and put the key back in its box.
				</AccordionItem>
			</Accordion>
		</div>
	);
}
