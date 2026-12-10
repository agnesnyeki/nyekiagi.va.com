interface LogoProps {
  variant?: 'dark' | 'light'
  compact?: boolean
}

export default function Logo({ variant = 'dark', compact = false }: LogoProps) {
  const logoSrc =
    variant === 'light'
      ? '/assets/brand/logo-dark-letteronly-transparent.png'
      : '/assets/brand/logo-light-letteronly-transparent.png'

  return (
    <a className={`brand brand--${variant}${compact ? ' brand--compact' : ''}`} href="/" aria-label="Nyéki Ágnes — főoldal">
      <img
        className="brand__mark"
        src={logoSrc}
        alt="Nyéki Ágnes logó"
        width="50"
        height="50"
      />
      <span className="brand__copy">
        <span className="brand__signature">Nyéki Ágnes</span>
        {!compact && <span className="brand__tagline">Rendszerépítés <i>•</i> Automatizáció <i>•</i> Támogatás</span>}
      </span>
    </a>
  )
}