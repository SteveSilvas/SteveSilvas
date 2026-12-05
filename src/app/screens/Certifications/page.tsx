"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import MainContainer from "@/Components/MainContainer";
import PageTitle from "@/Components/PageTitle";

import { certificates, type Certificate } from "@/data/certifications";

const Certifications: React.FC = () => {
	const [selected, setSelected] = useState<Certificate | null>(null);

	useEffect(() => {
		if (!selected) return;

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setSelected(null);
		};

		document.addEventListener("keydown", onKeyDown);
		document.body.style.overflow = "hidden";

		return () => {
			document.removeEventListener("keydown", onKeyDown);
			document.body.style.overflow = "unset";
		};
	}, [selected]);

	return (
		<MainContainer>
			<div className="w-full max-w-6xl px-5 py-12 sm:px-6 md:py-16 lg:px-8">
				<PageTitle
					eyebrow={`${certificates.length} certificados`}
					description="Cursos de desenvolvimento web, back-end, banco de dados, segurança e metodologias. Clique em um certificado para ampliar."
				>
					Certificados
				</PageTitle>

				<div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{certificates.map((certificate) => (
						<button
							key={certificate.alt}
							onClick={() => setSelected(certificate)}
							className="surface surface-hover flex flex-col overflow-hidden p-3 text-left"
						>
							<span className="relative block h-36 w-full rounded-xl bg-paper">
								<Image
									src={certificate.src}
									alt={certificate.alt}
									fill
									className="object-contain p-1"
									sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
								/>
							</span>
							<span className="mt-3 px-1 pb-1 text-sm font-semibold text-ink">
								{certificate.alt}
							</span>
						</button>
					))}
				</div>
			</div>

			{selected && (
				<div
					className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm"
					onClick={() => setSelected(null)}
					role="dialog"
					aria-modal="true"
					aria-label={selected.alt}
				>
					<div
						className="surface relative w-full max-w-3xl p-3"
						onClick={(event) => event.stopPropagation()}
					>
						<button
							onClick={() => setSelected(null)}
							aria-label="Fechar"
							className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-lg text-ink shadow-sm transition-colors hover:text-clay-deep"
						>
							×
						</button>
						<div className="relative h-[65vh] w-full rounded-xl bg-paper">
							<Image
								src={selected.src}
								alt={selected.alt}
								fill
								className="object-contain p-2"
								sizes="90vw"
							/>
						</div>
						<p className="px-2 pb-1 pt-3 text-sm font-semibold text-ink">
							{selected.alt}
						</p>
					</div>
				</div>
			)}
		</MainContainer>
	);
};

export default Certifications;
