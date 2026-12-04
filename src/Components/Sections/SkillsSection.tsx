import SectionHeading from "./SectionHeading";
import { skillGroups } from "@/data/skills";

const SkillsSection = () => (
	<section id="habilidades" className="w-full scroll-mt-24 border-t border-line/70 bg-white/50">
		<div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 md:py-20 lg:px-8">
			<SectionHeading
				eyebrow="Ferramentas e competências"
				title="Habilidades"
				description="O conjunto de tecnologias que uso no dia a dia, das linguagens ao desenho da solução."
			/>

			<div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{skillGroups.map((group) => (
					<section key={group.title} className="surface surface-hover p-6">
						<h3 className="text-base font-bold text-ink">{group.title}</h3>
						<span className="mt-3 block h-0.5 w-8 rounded-full bg-sage" />
						<ul className="mt-4 flex flex-wrap gap-1.5">
							{group.skills.map((skill) => (
								<li key={skill} className="chip chip-clay">
									{skill}
								</li>
							))}
						</ul>
					</section>
				))}
			</div>
		</div>
	</section>
);

export default SkillsSection;
