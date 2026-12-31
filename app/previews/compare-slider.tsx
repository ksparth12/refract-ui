import { Compare } from "refract-ui";

export default function Preview() {
	return (
		<div className="grid h-full place-items-center p-5">
			<Compare
				className="aspect-3/2 w-full max-w-lg"
				aria-label="How much of the original is shown"
				before="/scenes/maple-gray.jpg"
				after="/scenes/maple-color.jpg"
				beforeLabel="Before"
				afterLabel="After"
				crossOrigin="anonymous"
			/>
		</div>
	);
}
