import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { certificates } from "@/data/certifications";

const CertificationsTeaser = () => (
	<section className="w-full border-t border-line/70">
		<div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 md:py-20 lg:px-8">
			<div className="surface flex flex-col gap-8 p-8 md:flex-row md:items-center md:justify-between md:p-12">
				<div className="max-w-xl">
					<p className="eyebrow">Certificados</p>
					<h2 className="mt-2 text-2xl font-bold tracking-tight text-ink md:text-3xl">
						Do HTML ao deploy
					</h2>
					<p className="mt-4 leading-relaxed text-ink-soft">
						Front-end, back-end, banco de dados, segurança e metodologias. Ficam numa
						página própria, com visualização ampliada de cada certificado.
					</p>
				</div>

				<div className="flex items-center gap-6 md:flex-col md:items-end md:gap-4">
					<span className="flex items-baseline gap-2">
						<span className="text-5xl font-black leading-none text-clay-deep md:text-6xl">
							{certificates.length}
						</span>
						<span className="text-sm text-ink-soft">certificados</span>
					</span>
					<Link href="/screens/Certifications" className="btn btn-primary group">
						Ver certificados
						<FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
					</Link>
				</div>
			</div>
		</div>
	</section>
);

export default CertificationsTeaser;
