interface LogoProps {
  variant?: 'dark' | 'light'
  compact?: boolean
}

export default function Logo({ variant = 'dark', compact = false }: LogoProps) {
  const logoSrc = compact
    ? variant === 'light'
      ? '/assets/brand/logo-dark-letteronly-transparent.png'
      : '/assets/brand/logo-light-letteronly-transparent.png'
    : variant === 'light'
      ? '/assets/brand/logo-dark-transparent.png'
      : '/assets/brand/logo-light-transparent.png'

  return (
    <a className={`brand brand--${variant}${compact ? ' brand--compact' : ''}`} href="/" aria-label="Nyéki Ágnes — főoldal">
      <img
        className="brand__mark"
        src={logoSrc}
        alt="Nyéki Ágnes logó"
        width="43"
        height="43"
      />
      <span className="brand__copy">
        <span className="brand__signature">Nyéki Ágnes</span>
        {!compact && <span className="brand__tagline">Rendszerépítés <i>•</i> Automatizáció <i>•</i> Támogatás</span>}
      </span>
    </a>
  )
}
