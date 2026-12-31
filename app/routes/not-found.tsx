import { data, isRouteErrorResponse, Link } from "react-router";
import { Logo } from "~/components/app-shell";
import { Broken } from "~/components/broken";
import { Lost } from "~/components/lost";
import { Support } from "~/components/support";
import { COLUMN } from "~/home/part";
import { DOCS } from "~/docs";
import { ALL_PATH } from "~/previews";
import { NOT_FOUND } from "~/site";
import type { Route } from "./+types/not-found";

export function loader() {
	throw data(null, { status: 404 });
}

export const meta = () => NOT_FOUND;

export default function NotFound() {
	return null;
}

const textLink = "focus-ring rounded-md text-[14px] font-medium text-muted transition-colors hover:text-ink";

/** Any address without a page. It stands on its own, without the sidebar. */
export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	if (!isRouteErrorResponse(error) || error.status !== 404) return <Broken error={error} />;
	return (
		<div className={`${COLUMN} flex min-h-svh flex-col text-ink`}>
			<header className="flex h-[72px] items-center gap-3 sm:gap-7">
				<Logo />
				<nav aria-label="Main" className="ml-auto flex items-center gap-5 sm:gap-6">
					<Link prefetch="intent" to={DOCS.introduction.path} className={`${textLink} max-[374px]:hidden`}>Docs</Link>
					<Link prefetch="intent" to={ALL_PATH} className={`${textLink} max-sm:hidden`}>Components</Link>
				</nav>
				<Support />
			</header>
			<main className="flex flex-1 items-center py-8"><Lost /></main>
		</div>
	);
}
