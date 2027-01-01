import { useCallback, useEffect, useId, useLayoutEffect, useRef, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { DOC_LIST } from "~/docs";
import { ALL_PATH, DEMOS, componentPath, findEntry } from "~/previews";
import type { LookContext } from "~/routes/shell";
import { loadScene } from "~/scenes";
import { SPONSORS_PATH } from "~/sponsors";
import { BackdropChoice } from "./backdrop";
import { LookChoices } from "./choice";
import { Doodle } from "./doodle";
import { CloseIcon, MenuIcon } from "./icons";
import { Mark } from "./logo";
import { SiteFooter } from "./site-footer";
import { SponsorLine } from "./sponsor-icons";
import { Support } from "./support";
import { ThemeToggle } from "./theme";

export function Logo() {
	return (
		<Link prefetch="intent" to="/" className="focus-ring flex items-center gap-2 rounded-md text-[17px] font-semibold tracking-tight">
			<Mark width={22} height={22} className="-mx-[3px]" />
			<span className="whitespace-nowrap max-[349px]:sr-only">Refract UI</span>
		</Link>
	);
}

function Group({ title, children }: { title: string; children: ReactNode }) {
	const id = useId();
	return (
		<div className="grid">
			<p id={id} className="relative pb-1.5 text-xs font-medium text-muted">{title}</p>
			<ul aria-labelledby={id} className="grid gap-0.5">{children}</ul>
		</div>
	);
}

const Row = ({ to, title, onNear }: { to: string; title: string; onNear?: () => void }) => (
	<li>
		<NavLink
			prefetch="intent"
			to={to}
			end
			onPointerEnter={onNear}
			onFocus={onNear}
			className="focus-ring glide flex h-8 scroll-my-12 items-center rounded-xl px-2.5 text-[13px] font-medium text-muted transition-colors hover:bg-hover hover:text-ink aria-[current]:bg-transparent aria-[current]:text-ink"
		>
			<span className="relative">{title}</span>
		</NavLink>
	</li>
);

/** Every page, by group, with a mark that moves to the current one. */
function PageNav() {
	const nav = useRef<HTMLElement>(null);
	const mark = useRef<HTMLSpanElement>(null);
	const { pathname } = useLocation();

	const place = useCallback(() => {
		const rows = nav.current;
		// The observer can call once more after the page has left for one without a sidebar.
		if (!rows) return;
		const row = rows.querySelector<HTMLElement>("[aria-current]");
		// No row on a page that isn't in the list, and no layout inside a closed drawer.
		if (!row || !rows.offsetHeight) {
			delete rows.dataset.placed;
			return;
		}
		// Everything is read before anything is written: a read in between starts the move early.
		const { style } = mark.current!;
		const from = parseFloat(style.top);
		const top = row.offsetTop;
		const bottom = rows.offsetHeight - top - row.offsetHeight;
		if (rows.dataset.placed && top !== from) rows.dataset.placed = top > from ? "down" : "up";
		style.top = `${top}px`;
		style.bottom = `${bottom}px`;
		if (!rows.dataset.placed) {
			// In its place before it may move, so the first time it is simply there.
			void mark.current!.offsetTop;
			rows.dataset.placed = "still";
		}
	}, []);

	useLayoutEffect(place, [pathname]);
	useEffect(() => {
		const watch = new ResizeObserver(place);
		watch.observe(nav.current!);
		return () => watch.disconnect();
	}, []);
	// Keeps the current row in view: far down the list on a first visit, or half under an edge.
	const visited = useRef(false);
	useEffect(() => {
		const smooth = visited.current && !matchMedia("(prefers-reduced-motion: reduce)").matches;
		visited.current = true;
		nav.current!.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", behavior: smooth ? "smooth" : "instant" });
	}, [pathname]);

	return (
		<nav ref={nav} aria-label="Pages" className="rows relative grid gap-5">
			<span ref={mark} aria-hidden="true" className="mark current rounded-xl" />
			<Group title="Getting started">
				{DOC_LIST.map((doc) => <Row key={doc.path} to={doc.path} title={doc.title} />)}
				<Row to={ALL_PATH} title="All components" />
				<Row to={SPONSORS_PATH} title="Sponsors" />
			</Group>
			{DEMOS.map(({ title, items }) => (
				<Group key={title} title={title}>
					{/* The picture is there by the time the click is. */}
					{items.map((item) => <Row key={item.id} to={componentPath(item.id)} title={item.title} onNear={() => loadScene(item.scene)} />)}
				</Group>
			))}
		</nav>
	);
}

/** On small screens the sidebar is a drawer behind a menu button. */
function MobileMenu() {
	const drawer = useRef<HTMLDialogElement>(null);
	const { pathname } = useLocation();
	const open = () => {
		drawer.current?.showModal();
		// Not on the first link, where a phone would draw a ring around it.
		drawer.current?.focus({ preventScroll: true });
		drawer.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
	};
	useEffect(() => drawer.current?.close(), [pathname]);
	// An open drawer would keep the page out of reach once the window is wide enough to hide it.
	useEffect(() => {
		const wide = matchMedia("(min-width: 64rem)");
		const close = () => drawer.current?.close();
		wide.addEventListener("change", close);
		return () => wide.removeEventListener("change", close);
	}, []);
	return (
		<div className="lg:hidden">
			<button type="button" aria-label="Open menu" onClick={open} className="button">
				<MenuIcon />
			</button>
			<dialog
				ref={drawer}
				aria-label="Menu"
				tabIndex={-1}
				onClick={(event) => {
					const target = event.target as Element;
					// Outside the drawer, or a link to the page already open.
					if (target === event.currentTarget || target.closest("a")) event.currentTarget.close();
				}}
				className="drawer"
			>
				<div className="min-h-full p-4">
					<div className="flex items-center justify-between">
						<Logo />
						<button type="button" aria-label="Close menu" onClick={() => drawer.current?.close()} className="button">
							<CloseIcon />
						</button>
					</div>
					<div className="mt-5">
						<PageNav />
					</div>
				</div>
			</dialog>
		</div>
	);
}

/** At the top right of every page on wide screens. The bar with the menu button has them on small ones. */
export const PageTools = ({ className = "" }: { className?: string }) => (
	<div data-control className={`flex items-center gap-3 max-lg:hidden ${className}`}>
		<Support />
		<ThemeToggle />
	</div>
);

/** The top of a page: what it is and what you can do here, then more about it and how to get it. */
export function PageHeader({ title, about, large, aside, children }: { title: string; about: string; /** For a page to read. */ large?: boolean; aside?: ReactNode; children?: ReactNode }) {
	return (
		<header className={`relative grid gap-x-8 gap-y-3 max-lg:pt-0 xl:grid-cols-[minmax(0,1fr)_auto] ${large ? "pt-4 pb-8 lg:pt-10" : "py-4"}`}>
			<div className="flex flex-wrap items-center gap-x-4 gap-y-3 xl:contents">
				<h1 className={`min-w-0 flex-1 font-semibold text-balance max-sm:basis-full ${large ? "text-[32px]/[1.12] tracking-[-0.025em] sm:text-[42px]/[1.1]" : "text-2xl/8 tracking-tight"}`}>{title}</h1>
				<div className="flex items-center gap-2 xl:justify-end">
					{children}
					<PageTools />
				</div>
			</div>
			<p className={`text-pretty text-muted ${large ? "max-w-[620px] text-base/6 sm:text-[17px]/7" : "max-w-xl text-sm/5"}`}>{about}</p>
			{aside && <div className="flex min-w-0 items-start xl:justify-end">{aside}</div>}
		</header>
	);
}

/**
 * The frame of every page, all on one floor: the components and the glass to show them in on the
 * left, the page on the right. On small screens the sidebar is a drawer.
 */
export function AppShell({ look, setLook, picked, pick, children }: LookContext & { children: ReactNode }) {
	const page = useRef<HTMLDivElement>(null);
	const { pathname, hash } = useLocation();
	const shown = useRef(pathname);
	const entry = findEntry(pathname.split("/")[2]);
	useEffect(() => {
		if (shown.current === pathname) return;
		shown.current = pathname;
		// To the part of the page that the link names, or else to its top.
		const part = hash && document.getElementById(hash.slice(1));
		if (part) part.scrollIntoView();
		else page.current?.scrollTo({ top: 0 });
	}, [pathname]);

	return (
		<div className="min-h-dvh text-ink lg:grid lg:h-dvh lg:grid-cols-[256px_minmax(0,1fr)] lg:overflow-hidden">
			<aside className="hidden h-dvh flex-col p-4 lg:flex">
				<div className="flex h-8 shrink-0 items-center">
					<Logo />
				</div>
				<div className="scroll-area relative -mx-1 mt-4 min-h-0 flex-1">
					{/* The current row's shadow needs the room at the sides. */}
					<div className="scroll-fade h-full overflow-y-auto overscroll-contain px-1 pt-1 pb-3">
						<PageNav />
					</div>
					<span aria-hidden="true" className="scroll-thumb" />
				</div>
				{entry && (
					<div className="grid shrink-0 gap-4 border-t border-line pt-4 shadow-[inset_0_1px_0_var(--line-lit)]">
						{/* Above the backgrounds, so that the arrow to it stays on the picture and off the sponsors. */}
						<div className="relative">
							<LookChoices titled look={look} setLook={setLook} />
							<Doodle />
						</div>
						<div>
							<p className="pb-2 text-xs font-medium text-muted">Background</p>
							<BackdropChoice scene={picked[entry.id] ?? entry.scene} setScene={(scene) => pick(entry.id, scene)} />
						</div>
					</div>
				)}
			</aside>
			<div ref={page} className="flex min-h-dvh flex-col px-4 pb-4 lg:h-dvh lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:pl-2">
				<div className="flex items-center gap-2 py-4 sm:gap-3 lg:hidden">
					<MobileMenu />
					<Logo />
					<div className="ml-auto flex items-center gap-2 sm:gap-3">
						<Support />
						<ThemeToggle />
					</div>
				</div>
				{children}
				{/* The other pages have them where they fit best. */}
				{pathname.startsWith("/docs") && <SponsorLine className="mx-auto mt-20 w-full max-w-[1360px] border-t border-line pt-5" />}
				{/* The page of a component fills the window, so it ends without the footer. */}
				{!pathname.startsWith("/components/") && <div className="-mx-4 mt-auto -mb-4 lg:-ml-2"><SiteFooter framed /></div>}
			</div>
		</div>
	);
}
