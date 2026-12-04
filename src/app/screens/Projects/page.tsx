import React from "react";
import MainContainer from "@/Components/MainContainer";
import PageTitle from "@/Components/PageTitle";
import ProjectCard from "@/Components/ProjectCard";
import { projects } from "@/data/projects";

const Projects: React.FC = () => {
	return (
		<MainContainer>
			<div className="w-full max-w-6xl px-5 py-12 sm:px-6 md:py-16 lg:px-8">
				<PageTitle
					eyebrow="Portfólio"
					description="Projetos que saíram do papel: aplicações web, apps mobile e APIs em produção. Os marcados com “No ar” você pode abrir e usar agora."
				>
					Projetos
				</PageTitle>

				<div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{projects.map((project) => (
						<ProjectCard key={project.title} project={project} />
					))}
				</div>
			</div>
		</MainContainer>
	);
};

export default Projects;
