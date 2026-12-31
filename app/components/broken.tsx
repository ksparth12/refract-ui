import { Link } from "react-router";
import { ALL_PATH } from "~/previews";

/** When a page itself fails, which reloading may mend. */
export const Broken = ({ error }: { error: unknown }) => (
	<main className="grid min-h-[60dvh] place-content-center justify-items-center gap-2 px-5 text-center">
		<h1 className="text-3xl font-semibold tracking-tight">Something went wrong</h1>
		<p className="text-muted">Reload the page to try again.</p>
		{import.meta.env.DEV && error instanceof Error && <pre className="max-w-full overflow-x-auto text-left text-xs">{error.stack}</pre>}
		<Link to={ALL_PATH} className="focus-ring mt-3 rounded-md font-medium underline underline-offset-4">
			Browse components
		</Link>
	</main>
);
