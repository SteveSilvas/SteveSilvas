import type { IconType } from "react-icons";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { site } from "./site";

export type Contact = {
	label: string;
	value: string;
	href: string;
	icon: IconType;
};

export const contacts: Contact[] = [
	{ label: "E-mail", value: site.email, href: `mailto:${site.email}`, icon: FaEnvelope },
	{ label: "WhatsApp", value: site.phoneLabel, href: site.whatsappUrl, icon: FaWhatsapp },
	{ label: "GitHub", value: site.githubHandle, href: site.githubUrl, icon: FaGithub },
	{ label: "LinkedIn", value: site.linkedinHandle, href: site.linkedinUrl, icon: FaLinkedin },
];

export const socialContacts = contacts.filter((contact) => contact.label !== "WhatsApp");
