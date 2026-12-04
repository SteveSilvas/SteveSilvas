import SectionHeading from "./SectionHeading";
import { training } from "@/data/training";

const TrainingSection = () => (
	<section id="formacao" className="w-full scroll-mt-24 border-t border-line/70">
		<div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 md:py-20 lg:px-8">
			<SectionHeading
				eyebrow="Trajetória acadêmica"
				title="Formação"
				description="Formação técnica e superior em tecnologia, sempre acompanhada de cursos livres para manter o repertório atualizado."
			/>

			<ol className="mt-10 grid gap-4 md:grid-cols-3">
				{training.map((item) => (
					<li key={item.course} className="surface surface-hover flex flex-col gap-2 p-6">
						<span className="chip chip-sage w-fit">{item.date}</span>
						<h3 className="mt-1 text-lg font-bold text-ink">{item.institution}</h3>
						<p className="leading-relaxed text-ink-soft">{item.course}</p>
					</li>
				))}
			</ol>
		</div>
	</section>
);

export default TrainingSection;
