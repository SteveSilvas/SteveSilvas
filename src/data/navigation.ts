export type NavItem = {
	href: string;
	label: string;
	section?: string;
};

export const navItems: NavItem[] = [
	{ href: "/screens/About", label: "Sobre" },
	{ href: "/screens/Projects", label: "Projetos" },
	{ href: "/#formacao", label: "Formação", section: "formacao" },
	{ href: "/screens/Certifications", label: "Certificados" },
	{ href: "/#experiencia", label: "Experiências", section: "experiencia" },
	{ href: "/#habilidades", label: "Habilidades", section: "habilidades" },
	{ href: "/screens/Contact", label: "Contatos" },
];
