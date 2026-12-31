import { Card, Tab, TabList, TabPanel, Tabs } from "refract-ui";

export default function Preview() {
	return (
		<div className="grid h-full place-items-center p-5">
			<Card className="w-full max-w-sm" heading="Lemon pasta" description="Two people, 20 minutes">
				<Tabs defaultValue="needs">
					<TabList label="Recipe">
						<Tab value="needs">You need</Tab>
						<Tab value="steps">Steps</Tab>
						<Tab value="notes">Notes</Tab>
					</TabList>
					<TabPanel value="needs">
						<ul className="grid gap-2 text-[15px]">
							<li>200 g spaghetti</li>
							<li>1 lemon, juice and peel</li>
							<li>60 g hard cheese, grated</li>
							<li>Olive oil and black pepper</li>
						</ul>
					</TabPanel>
					<TabPanel value="steps">
						<ol className="grid list-decimal gap-2 ps-5 text-[15px]">
							<li>Cook the pasta and keep a cup of its water.</li>
							<li>Stir lemon, oil and cheese into a cream.</li>
							<li>Mix it all with a little water until it shines.</li>
						</ol>
					</TabPanel>
					<TabPanel value="notes">
						<p className="text-[15px]">Take the pan off the heat before the cheese goes in, or it will clump.</p>
					</TabPanel>
				</Tabs>
			</Card>
		</div>
	);
}
