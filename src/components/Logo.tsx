import { useLanguage } from '../context/LanguageContext'

interface LogoProps {
  variant?: 'dark' | 'light'
  compact?: boolean
}

export default function Logo({ variant = 'dark', compact = false }: LogoProps) {
  const { t } = useLanguage()
  const logoSrc =
    variant === 'light'
      ? '/assets/brand/logo-dark-letteronly-transparent.png'
      : '/assets/brand/logo-light-letteronly-transparent.png'

  return (
    <a className={`brand brand--${variant}${compact ? ' brand--compact' : ''}`} href="/" aria-label={t.brand.homeAria}>
      <img
        className="brand__mark"
        src={logoSrc}
        alt={t.brand.logoAlt}
        width="50"
        height="50"
      />
      <span className="brand__copy">
        <span className="brand__signature">Nyéki Ágnes</span>
        {!compact && <span className="brand__tagline">{t.brand.tagline} <i>•</i> {t.brand.automation} <i>•</i> {t.brand.support}</span>}
      </span>
    </a>
  )
}