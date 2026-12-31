import type { ReactNode } from "react";

/** The column everything on the homepage keeps to, but for what runs from edge to edge. */
export const COLUMN = "mx-auto w-full max-w-[1360px] px-4 sm:px-6";

export const Heading = ({ title, about }: { title: string; about: ReactNode }) => (
	<div className="max-w-[640px] px-1 pb-8">
		<h2 className="text-[30px]/[1.12] font-semibold tracking-[-0.025em] text-balance sm:text-[40px]">{title}</h2>
		<p className="pt-3 text-[16px]/6 text-pretty text-muted sm:text-[17px]/7">{about}</p>
	</div>
);

/** A section of the homepage. When wide, its content runs from edge to edge. */
export const Part = ({ title, about, wide, children }: { title: string; about: ReactNode; wide?: boolean; children: ReactNode }) => (
	<section className="pt-24 sm:pt-32">
		<div className={COLUMN}>
			<Heading title={title} about={about} />
			{!wide && children}
		</div>
		{wide && children}
	</section>
);
