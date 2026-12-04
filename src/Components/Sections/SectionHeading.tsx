import type { ReactNode } from "react";

interface Props {
	eyebrow: string;
	title: string;
	description?: string;
	action?: ReactNode;
}

const SectionHeading = ({ eyebrow, title, description, action }: Props) => (
	<div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
		<div className="max-w-2xl">
			<p className="eyebrow">{eyebrow}</p>
			<h2 className="mt-2 text-3xl font-bold tracking-tight text-ink md:text-4xl">{title}</h2>
			<span className="mt-4 block h-1 w-14 rounded-full bg-gradient-to-r from-clay to-sage" />
			{description && (
				<p className="mt-5 text-base leading-relaxed text-ink-soft">{description}</p>
			)}
		</div>
		{action && <div className="shrink-0">{action}</div>}
	</div>
);

export default SectionHeading;
