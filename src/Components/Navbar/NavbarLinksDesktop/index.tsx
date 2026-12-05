"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BsWhatsapp } from "react-icons/bs";
import { navItems } from "@/data/navigation";
import { site } from "@/data/site";

const NavbarLinksDesktop = () => {
	const pathname = usePathname();
	const [activeSection, setActiveSection] = useState<string | null>(null);
	const visibleSections = useRef<Set<string>>(new Set());

	useEffect(() => {
		if (pathname !== "/") return;

		const sectionIds = ["projetos", "experiencia", "formacao", "habilidades"];
		const sections = sectionIds
			.map((id) => document.getElementById(id))
			.filter((element): element is HTMLElement => element !== null);
		const visible = visibleSections.current;
		visible.clear();

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) visible.add(entry.target.id);
					else visible.delete(entry.target.id);
				});
				setActiveSection(sectionIds.find((id) => visible.has(id)) ?? null);
			},
			{ rootMargin: "-45% 0px -50% 0px" },
		);

		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, [pathname]);

	return (
		<nav className="hidden items-center gap-1 md:flex lg:gap-2">
			{navItems.map((item) => {
				const isActive =
					pathname === item.page ||
					(item.section
						? pathname === "/" && activeSection === item.section
						: pathname === item.href);

				return (
					<Link
						key={item.href}
						href={item.href}
						aria-current={isActive ? "page" : undefined}
						className={`rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200 lg:px-4 ${
							isActive
								? "bg-clay-tint text-clay-deep"
								: "text-ink-soft hover:bg-white hover:text-ink"
						}`}
					>
						{item.label}
					</Link>
				);
			})}

			<Link
				href={site.whatsappUrl}
				target="_blank"
				rel="noopener noreferrer"
				className="btn btn-primary ml-2 px-5 py-2.5 text-sm"
			>
				<BsWhatsapp className="text-base" />
				Contrate
			</Link>
		</nav>
	);
};

export default NavbarLinksDesktop;
