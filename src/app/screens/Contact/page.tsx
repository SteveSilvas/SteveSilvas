import React from "react";
import MainContainer from "@/Components/MainContainer";
import PageTitle from "@/Components/PageTitle";
import { contacts } from "@/data/contacts";

const Contact: React.FC = () => {
	return (
		<MainContainer>
			<div className="w-full max-w-3xl px-5 py-12 sm:px-6 md:py-16 lg:px-8">
				<PageTitle
					eyebrow="Vamos conversar"
					description="Tem um projeto, uma ideia ou um sistema que precisa de mãos experientes? Respondo rápido e gosto de entender o problema antes de falar de código."
				>
					Contatos
				</PageTitle>

				<div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
					{contacts.map(({ label, value, href, icon: Icon }) => (
						<a
							key={label}
							href={href}
							target={href.startsWith("http") ? "_blank" : undefined}
							rel="noopener noreferrer"
							className="surface surface-hover flex items-center gap-4 p-5"
						>
							<span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-clay-tint text-lg text-clay-deep">
								<Icon />
							</span>
							<span className="flex min-w-0 flex-col">
								<strong className="text-sm font-semibold text-ink">{label}</strong>
								<span className="break-words text-sm text-ink-soft">{value}</span>
							</span>
						</a>
					))}
				</div>
			</div>
		</MainContainer>
	);
};

export default Contact;
