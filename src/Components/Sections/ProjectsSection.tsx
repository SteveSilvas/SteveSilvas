import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import ProjectCard from "@/Components/ProjectCard";
import SectionHeading from "./SectionHeading";
import { featuredProjects, projects } from "@/data/projects";

const ProjectsSection = () => (
	<section id="projetos" className="w-full scroll-mt-24 border-t border-line/70">
		<div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 md:py-20 lg:px-8">
			<SectionHeading
				eyebrow="Portfólio"
				title="Projetos"
				description="Aplicações web e apps mobile que saíram do papel. Os marcados com “No ar” você pode abrir e usar agora."
				action={
					<Link href="/screens/Projects" className="btn btn-outline group">
						Ver os {projects.length} projetos
						<FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
					</Link>
				}
			/>

			<div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{featuredProjects.map((project) => (
					<ProjectCard key={project.title} project={project} />
				))}
			</div>
		</div>
	</section>
);

export default ProjectsSection;
