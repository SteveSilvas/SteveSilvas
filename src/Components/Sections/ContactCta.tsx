import Link from "next/link";
import { BsWhatsapp } from "react-icons/bs";
import { site } from "@/data/site";

const ContactCta = () => (
	<section id="contato" className="w-full scroll-mt-24 border-t border-line/70 bg-white/50">
		<div className="mx-auto w-full max-w-3xl px-5 py-16 text-center sm:px-6 md:py-24 lg:px-8">
			<p className="eyebrow">Vamos conversar</p>
			<h2 className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">
				Tem um projeto em mente?
			</h2>
			<p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink-soft">
				Respondo rápido e gosto de entender o problema antes de falar de código.
			</p>

			<div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
				<a
					href={site.whatsappUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="btn btn-primary"
				>
					<BsWhatsapp className="text-lg" />
					Falar no WhatsApp
				</a>
				<Link href="/screens/Contact" className="btn btn-outline">
					Ver todos os contatos
				</Link>
			</div>
		</div>
	</section>
);

export default ContactCta;
