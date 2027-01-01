import { data, isRouteErrorResponse } from "react-router";
import { PageTools } from "~/components/app-shell";
import { Broken } from "~/components/broken";
import { Lost } from "~/components/lost";
import { Preview } from "~/components/preview";
import { ALL_PATH, componentPath, findEntry, headingOf } from "~/previews";
import { example, structuredData } from "~/schema";
import { NOT_FOUND, pageMeta, sharePath } from "~/site";
import type { Route } from "./+types/component";

/** Inside the frame, so the list of components stays beside it. */
export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	if (!isRouteErrorResponse(error) || error.status !== 404) return <Broken error={error} />;
	return (
		<>
			<PageTools className="justify-end py-4" />
			<main className="mx-auto flex w-full max-w-[1100px] flex-1 items-center py-8"><Lost /></main>
		</>
	);
}

const check = (id: string) => {
	if (!findEntry(id)) throw data(null, { status: 404 });
	return null;
};

export const loader = ({ params }: Route.LoaderArgs) => check(params.id);

/** The browser has every component already, so moving between them doesn't wait for the server. */
export const clientLoader = ({ params }: Route.ClientLoaderArgs) => check(params.id);

export function meta({ params }: Route.MetaArgs) {
	const entry = findEntry(params.id);
	if (!entry) return NOT_FOUND;
	const page = { path: componentPath(entry.id), description: entry.about };
	const [name, image] = [headingOf(entry), sharePath(entry.id)];
	return [
		...pageMeta({ ...page, title: entry.searchTitle, image: { src: image, alt: `Liquid Glass ${entry.name} for React, on a photo` } }),
		structuredData({ ...page, name, image, trail: [["Components", ALL_PATH], [entry.title, page.path]], about: example({ ...page, name, image }) }),
	];
}

export default function ComponentPage({ params }: Route.ComponentProps) {
	const entry = findEntry(params.id)!;
	return (
		<main className="relative flex flex-1 flex-col">
			<Preview entry={entry} />
		</main>
	);
}
