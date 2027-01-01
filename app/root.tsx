import { useEffect } from "react";
import {
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import { ThemeScript } from "~/components/theme";
import { watchStars } from "~/live-stars";
import { askStars } from "~/stars";
import { SCRIPT_PATH, START } from "~/visits";
import "./app.css";

export const links: Route.LinksFunction = () => [
	{ rel: "icon", href: "/favicon.ico", sizes: "48x48" },
	{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
	{ rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
	{ rel: "manifest", href: "/site.webmanifest" },
];

export const loader = async ({ context }: Route.LoaderArgs) => ({ stars: await context.get(askStars)() });

/** Moving between pages asks for nothing. The stars are kept up to date on their own (live-stars.ts). */
export const shouldRevalidate = () => false;

export function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<ThemeScript />
				<Meta />
				<Links />
				{import.meta.env.PROD && (
					<>
						<script dangerouslySetInnerHTML={{ __html: START }} />
						<script async fetchPriority="low" src={SCRIPT_PATH} />
					</>
				)}
			</head>
			<body>
				{children}
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	useEffect(watchStars, []);
	return <Outlet />;
}

/** Only for a failure of the frame itself: pages show their own errors inside it. */
export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	return (
		<main className="p-6">
			<h1 className="text-2xl font-semibold">Something went wrong</h1>
			{import.meta.env.DEV && error instanceof Error && (
				<pre className="mt-4 overflow-x-auto text-xs">{error.stack}</pre>
			)}
		</main>
	);
}
