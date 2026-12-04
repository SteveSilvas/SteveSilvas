export type SkillGroup = {
	title: string;
	skills: string[];
};

export const skillGroups: SkillGroup[] = [
	{
		title: "Soft Skills",
		skills: [
			"Comunicação",
			"Trabalho em equipe",
			"Resolução de problemas",
			"Adaptabilidade",
			"Gestão de tempo",
			"Liderança",
			"Empatia",
		],
	},
	{
		title: "Front-End",
		skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "React Native", "Lit"],
	},
	{
		title: "Back-End",
		skills: [".NET", "Node", "Express", "Sequelize", "Entity Framework", "APIs REST"],
	},
	{
		title: "Bancos de Dados",
		skills: ["SQL Server", "Postgres", "MySQL", "MongoDB", "Solr"],
	},
	{
		title: "Linguagens",
		skills: ["C#", "Java", "Python", "PHP", "JavaScript", "TypeScript", "SQL", "HTML", "CSS", "Git"],
	},
	{
		title: "Outras Habilidades",
		skills: [
			"Design (Figma, Canva)",
			"Arquitetura de Sistemas",
			"Documentação",
			"Investigação de Bugs",
			"Lógica de Negócio",
			"Linha de Comando",
			"UML",
			"Scrum",
		],
	},
];
