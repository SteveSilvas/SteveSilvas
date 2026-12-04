import SectionHeading from "./SectionHeading";
import { experiences } from "@/data/experiences";

const ExperienceSection = () => (
	<section id="experiencia" className="w-full scroll-mt-24 border-t border-line/70 bg-white/50">
		<div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 md:py-20 lg:px-8">
			<SectionHeading
				eyebrow="Carreira"
				title="Experiências"
				description="Times de produto e sistemas corporativos, do levantamento de requisitos ao deploy."
			/>

			<ol className="mt-10 space-y-5 border-l border-line pl-6 md:pl-8">
				{experiences.map((item) => (
					<li key={item.company} className="relative">
						<span className="absolute -left-6 top-7 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-paper bg-clay-deep md:-left-8" />
						<article className="surface surface-hover p-6">
							<div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
								<h3 className="text-lg font-bold text-ink">{item.company}</h3>
								<span className="chip chip-clay w-fit">{item.date}</span>
							</div>
							<p className="mt-1 font-medium text-ink-soft">{item.role}</p>
							<ul className="mt-4 flex flex-wrap gap-1.5">
								{item.technologies.split(", ").map((tech) => (
									<li key={tech} className="chip chip-sage">
										{tech}
									</li>
								))}
							</ul>
						</article>
					</li>
				))}
			</ol>
		</div>
	</section>
);

export default ExperienceSection;
