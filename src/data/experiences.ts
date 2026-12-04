export type Experience = {
	company: string;
	role: string;
	technologies: string;
	date: string;
};

export const experiences: Experience[] = [
	{
		company: "Grupo GPS",
		role: "Analista de Sistemas - Pleno",
		technologies:
			"C#, .NET Core, Postgres, Visual Studio, Visual Studio Code, Git, GitHub, JavaScript, TypeScript, React, Postman, Azure",
		date: "2024 - Atual",
	},
	{
		company: "Copart Leilões Brasil",
		role: "Desenvolvedor de Sistemas - Júnior",
		technologies:
			"C#, .NET Core, SQL Server, Visual Studio, Visual Studio Code, Git, GitHub, JavaScript, TypeScript, Lit, React Native, Postman, Jira, Jenkins, Spinnaker, IIS",
		date: "2022 - 2024",
	},
];
