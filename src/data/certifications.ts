import type { StaticImageData } from "next/image";

import bancoDeDados from "@/assets/certificates/banco_de_dados.png";
import csharpBasico from "@/assets/certificates/csharp_basico.png";
import csharpPoo from "@/assets/certificates/csharp_poo.jpg";
import css from "@/assets/certificates/css.png";
import designGrafico from "@/assets/certificates/design_grafico.png";
import htmlAvancado from "@/assets/certificates/html_avancado.png";
import htmlBasico from "@/assets/certificates/html_basico.png";
import htmlCss from "@/assets/certificates/html_css.png";
import ingles from "@/assets/certificates/ingles.png";
import introJavascript from "@/assets/certificates/intro_javascript.png";
import javaBasico from "@/assets/certificates/java_basico.png";
import lgpd from "@/assets/certificates/lgpd.png";
import modelagem from "@/assets/certificates/modelagem.png";
import powerbi from "@/assets/certificates/introducao_powerbi.png";
import phpPoo from "@/assets/certificates/php_poo.png";
import reactTypescript from "@/assets/certificates/react_typescript.png";
import restNode from "@/assets/certificates/rest_node.png";
import segurancaApi from "@/assets/certificates/seguranca_api.png";
import sistemas from "@/assets/certificates/sistemas.png";
import typescript from "@/assets/certificates/typescript.png";
import typescriptPoo from "@/assets/certificates/typescript_poo.png";

export type Certificate = {
	src: StaticImageData;
	alt: string;
};

export const certificates: Certificate[] = [
	{ src: designGrafico, alt: "Design Gráfico" },
	{ src: htmlBasico, alt: "HTML Básico" },
	{ src: htmlCss, alt: "HTML com CSS" },
	{ src: htmlAvancado, alt: "HTML Avançado" },
	{ src: css, alt: "Inovando com CSS" },
	{ src: introJavascript, alt: "Introdução ao JavaScript" },
	{ src: typescript, alt: "Introdução ao TypeScript" },
	{ src: typescriptPoo, alt: "POO com TypeScript" },
	{ src: reactTypescript, alt: "React com TypeScript" },
	{ src: restNode, alt: "Arquitetura REST com NodeJS" },
	{ src: javaBasico, alt: "Java Básico" },
	{ src: csharpBasico, alt: "C# Básico" },
	{ src: csharpPoo, alt: "C# POO" },
	{ src: phpPoo, alt: "PHP POO" },
	{ src: modelagem, alt: "Modelagem de Dados" },
	{ src: bancoDeDados, alt: "Banco de Dados" },
	{ src: powerbi, alt: "Introdução ao Power BI" },
	{ src: segurancaApi, alt: "Segurança em API" },
	{ src: sistemas, alt: "Sistemas Operacionais" },
	{ src: ingles, alt: "Inglês - Basic Review" },
	{ src: lgpd, alt: "LGPD" },
];
