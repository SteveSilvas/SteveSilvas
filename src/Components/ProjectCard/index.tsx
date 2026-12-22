import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaDownload, FaGithub } from "react-icons/fa";
import type { Project } from "@/data/projects";

const ProjectCard = ({ project }: { project: Project }) => {
const primaryHref = project.redirect ?? project.source;

return (
<article className="surface surface-hover group flex flex-col overflow-hidden">
{primaryHref && (
<Link
href={primaryHref}
target="_blank"
rel="noopener noreferrer"
className="flex flex-1 flex-col"
>
<div className="relative aspect-[16/10] w-full overflow-hidden bg-paper">
<Image
src={project.src}
alt={project.title}
fill
className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
/>
{project.live && (
<span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[0.7rem] font-semibold text-clay-deep shadow-sm backdrop-blur">
<span className="h-1.5 w-1.5 rounded-full bg-clay-deep" />
No ar
</span>
)}
</div>

<div className="flex flex-1 flex-col gap-2.5 p-5 pb-3">
<h3 className="text-lg font-bold text-ink transition-colors duration-200 group-hover:text-clay-deep">
{project.title}
</h3>
<p className="text-sm leading-relaxed text-ink-soft">{project.description}</p>
<span className="mt-auto pt-2 text-xs font-medium text-ink-soft/75">{project.stack}</span>
</div>
</Link>
)}

<div className="flex flex-wrap items-center justify-between gap-2 px-5 pb-5">
{project.redirect && (
<Link
href={project.redirect}
target="_blank"
rel="noopener noreferrer"
className="inline-flex items-center gap-1.5 text-sm font-semibold text-clay-deep"
>
Ver projeto
<FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
</Link>
)}

<div className="flex flex-wrap items-center gap-2">
{project.source && (
<a
href={project.source}
target="_blank"
rel="noopener noreferrer"
className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink transition-colors duration-200 hover:border-clay hover:bg-clay-tint hover:text-clay-deep"
aria-label={`Ver o código fonte de ${project.title} no GitHub`}
>
<FaGithub className="text-[0.85rem]" />
Ver código
</a>
)}

{project.download && (
<a
href={project.download}
target="_blank"
rel="noopener noreferrer"
className="chip chip-clay transition-colors duration-200 hover:bg-clay-deep hover:text-white"
aria-label={`Baixar o APK de ${project.title}`}
>
<FaDownload className="text-[0.7rem]" />
Baixar APK
</a>
)}
</div>
</div>
</article>
);
};

export default ProjectCard;
