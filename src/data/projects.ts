import type { StaticImageData } from "next/image";

import competitiverso from "@/assets/projects/competitiverso.png";
import dialogame from "@/assets/projects/dialogame.png";
import jogoDaMemoria from "@/assets/projects/jogo_da_memoria.png";
import geracaoZine from "@/assets/projects/geracao_zine.png";
import jogoVelhaWeb from "@/assets/projects/jogo_velha_web.png";
import jogoVelha from "@/assets/projects/jogo_velha.png";
import localiDados from "@/assets/projects/LocaliDados.png";
import universodanmatema from "@/assets/projects/universodanmatema.png";
import aulasUniversodanmatema from "@/assets/projects/aulas_universodanmatema.png";
import meuPortifolio from "@/assets/projects/meu_portifolio.png";

export type Project = {
	src: StaticImageData;
	title: string;
	description: string;
	stack: string;
	redirect?: string;
	source?: string;
	download?: string;
	live?: boolean;
};

export const projects: Project[] = [
	{
		src: geracaoZine,
		title: "Geração Zine - Web",
		description:
			"Plataforma para criadores independentes transformarem ideias, arte e narrativas em publicações autorais.",
		stack: "Next.js, TypeScript e Tailwind CSS.",
		redirect: "https://geracaozine.com.br",
		live: true,
	},
	{
		src: competitiverso,
		title: "Competitiverso - Web & Mobile",
		description:
			"Arena digital de jogos de tabuleiro e de mesa: Ludo, dominó, damas, xadrez, truco, pife, tranca, batalha naval e mais. Dá para jogar contra o bot, no mesmo aparelho ou em salas Bluetooth entre celulares.",
		stack: "React Native, Expo, TypeScript e NativeWind.",
		redirect: "https://competitiverso.onawe.com.br",
		source: "https://github.com/SteveSilvas/Competitiverso",
		download: "https://github.com/SteveSilvas/Competitiverso/releases/latest",
		live: true,
	},
	{
		src: jogoDaMemoria,
		title: "Jogo da Memória - Web",
		description:
			"Jogo da memória para dois jogadores: vire as cartas, encontre os pares e marque mais pontos que o adversário.",
		stack: "React e TypeScript.",
		redirect: "https://jogo-da-memoria-react-dun.vercel.app",
		source: "https://github.com/SteveSilvas/Jogo_da_Memoria_React",
		live: true,
	},
	{
		src: dialogame,
		title: "DialoGame - Web",
		description:
			"Jogo educativo que transforma a alfabetização em brincadeira: reconhecimento de letras, números, vogais e consoantes.",
		stack: "React, TypeScript, Jotai, HTML e CSS.",
		redirect: "https://dialo-game.vercel.app",
		source: "https://github.com/SteveSilvas/dialo-game",
		live: true,
	},
	{
		src: jogoVelhaWeb,
		title: "Jogo da Velha - Web",
		description: "Jogo da velha web desenvolvido para praticar lógica de programação.",
		stack: "React, TypeScript, HTML e CSS.",
		redirect: "https://stevesilvas.github.io/JogoDaVelha/",
		source: "https://github.com/SteveSilvas/JogoDaVelha",
		live: true,
	},
	{
		src: jogoVelha,
		title: "Jogo da Velha - Mobile",
		description: "Versão mobile do jogo da velha, com arquivo .apk disponível para instalação.",
		stack: "React Native e TypeScript.",
		source: "https://github.com/SteveSilvas/JogoDaVelha_Mobile",
	},
	{
		src: localiDados,
		title: "LocaliDados - Mobile",
		description: "Aplicativo para busca de endereço por CEP e de CEP por endereço.",
		stack: "React Native e TypeScript.",
		source: "https://github.com/SteveSilvas/LocaliDados",
	},
	{
		src: universodanmatema,
		title: "Universo Dan Matema - Web",
		description: "Plataforma educacional com conteúdo de matemática.",
		stack: "Next.js, TypeScript e Tailwind CSS.",
		source: "https://github.com/SteveSilvas/dan-matema",
	},
	{
		src: aulasUniversodanmatema,
		title: "Aulas - Universo Dan Matema",
		description: "Área de aulas da plataforma Universo Dan Matema.",
		stack: "Next.js, TypeScript e Tailwind CSS.",
		source: "https://github.com/SteveSilvas/aulas-mat-universodanmatema",
	},
	{
		src: meuPortifolio,
		title: "Portfólio - Web",
		description: "Este site, construído para apresentar meus projetos e trajetória.",
		stack: "Next.js, TypeScript e Tailwind CSS.",
		redirect: "https://stevesilva.onawe.com.br",
		source: "https://github.com/SteveSilvas/SteveSilvas",
		live: true,
	},
];

export const featuredProjects = projects.slice(0, 3);
