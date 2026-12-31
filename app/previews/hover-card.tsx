import { Card, HoverCard } from "refract-ui";

export default function Preview() {
	return (
		<div className="grid h-full place-items-center p-5">
			<Card className="w-full max-w-md" heading="Day three: along the cliffs">
				<p className="text-[17px] leading-relaxed">
					Start early and follow the white stones to the{" "}
					<HoverCard
						content={
							<div className="grid w-60 gap-1">
								<b className="text-[17px] font-semibold">Gull Point Lighthouse</b>
								<span className="text-[15px]">Built in 1871, 34 meters high. The stairs are open from 10:00 to 16:00.</span>
							</div>
						}
					>
						<a href="#lighthouse" className="font-semibold whitespace-nowrap underline underline-offset-4" onClick={(event) => event.preventDefault()}>old lighthouse</a>
					</HoverCard>
					. The path back goes through the pines and is easier on tired feet.
				</p>
			</Card>
		</div>
	);
}
