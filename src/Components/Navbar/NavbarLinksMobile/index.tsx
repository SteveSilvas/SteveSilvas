"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BsWhatsapp } from "react-icons/bs";
import { navItems } from "@/data/navigation";
import { site } from "@/data/site";

interface INavbarLinksMobileProps {
	isOpen: boolean;
	setIsOpen: (open: boolean) => void;
}

const NavbarLinksMobile: React.FC<INavbarLinksMobileProps> = ({ isOpen, setIsOpen }) => {
	const pathname = usePathname();

	return (
		<div
			className={`bg-paper transition-all duration-300 ease-in-out md:hidden ${
				isOpen
					? "max-h-[calc(100dvh-4rem)] overflow-y-auto opacity-100"
					: "max-h-0 overflow-hidden opacity-0"
			}`}
		>
			<nav className="flex flex-col gap-1 border-t border-line px-5 pb-6 pt-4">
				{navItems.map((item) => (
					<Link
						key={item.href}
						href={item.href}
						onClick={() => setIsOpen(false)}
						aria-current={pathname === item.href ? "page" : undefined}
						className={`rounded-xl px-4 py-3 text-base font-medium transition-colors duration-200 ${
							pathname === item.href
								? "bg-clay-tint text-clay-deep"
								: "text-ink-soft hover:bg-white hover:text-ink"
						}`}
					>
						{item.label}
					</Link>
				))}

				<Link
					href={site.whatsappUrl}
					target="_blank"
					rel="noopener noreferrer"
					onClick={() => setIsOpen(false)}
					className="btn btn-primary mt-3 w-full"
				>
					<BsWhatsapp className="text-lg" />
					Contrate
				</Link>
			</nav>
		</div>
	);
};

export default NavbarLinksMobile;
