interface LogoMarkProps {
	idPrefix: string;
	className?: string;
}

export const LogoMark = ({ idPrefix, className }: LogoMarkProps) => (
	<svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
		<defs>
			<linearGradient id={`${idPrefix}-fita`} x1="0.08" y1="0.05" x2="0.92" y2="0.95">
				<stop offset="0" stopColor="var(--color-clay)" />
				<stop offset="1" stopColor="var(--color-sage)" />
			</linearGradient>
		</defs>
		<path
			d="M88 36C88 21 70 14 56 20C41 26 38 44 51 53L70 65C83 74 80 92 65 98C50 104 33 96 33 80"
			fill="none"
			stroke={`url(#${idPrefix}-fita)`}
			strokeWidth="15"
			strokeLinecap="round"
		/>
	</svg>
);

interface LogoProps {
	idPrefix?: string;
	className?: string;
	markClassName?: string;
	wordClassName?: string;
}

const Logo = ({
	idPrefix = "logo",
	className = "",
	markClassName = "h-9 w-9 md:h-10 md:w-10",
	wordClassName = "text-[0.7rem]",
}: LogoProps) => (
	<span className={`flex items-center gap-2.5 ${className}`}>
		<LogoMark idPrefix={idPrefix} className={markClassName} />
		<span className={`flex items-baseline gap-1.5 ${wordClassName}`}>
			<span className="font-semibold tracking-[0.18em] text-ink">STEVE</span>
			<span className="font-light tracking-[0.18em] text-clay-deep">SILVA</span>
		</span>
	</span>
);

export default Logo;
