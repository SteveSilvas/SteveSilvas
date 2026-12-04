import Link from "next/link";
import Logo from "@/Components/Logo";

interface Props {
	onClose: () => void;
}

const NavbarLogo: React.FC<Props> = ({ onClose }) => (
	<Link
		href="/"
		aria-label="Steve Silva — página inicial"
		className="flex-shrink-0 transition-opacity duration-200 hover:opacity-80"
		onClick={onClose}
	>
		<Logo idPrefix="nav" />
	</Link>
);

export default NavbarLogo;
