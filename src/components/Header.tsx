import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import LanguageToggle from './LanguageToggle'
import Logo from './Logo'

const links = [
  ['services', 'szolgaltatasok'],
  ['jamie', 'jamie-demo'],
  ['about', 'rolam'],
  ['faq', 'gyik'],
] as const

export default function Header() {
  const { t } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo compact />
        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? t.header.menuClose : t.header.menuOpen}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${isMenuOpen ? ' main-nav--open' : ''}`} aria-label={t.header.navLabel}>
          {links.map(([labelKey, id]) => (
            <Link key={id} to={`/#${id}`} onClick={() => setIsMenuOpen(false)}>{t.header[labelKey]}</Link>
          ))}
          <LanguageToggle />
          <button
            className="button button--primary header-cta"
            type="button"
            data-cal-namespace="15min"
            data-cal-link="agnes-nyeki-e9ev9d/15min"
            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
            onClick={() => setIsMenuOpen(false)}
          >
            {t.header.booking} <ArrowUpRight size={16} />
          </button>
        </nav>
      </div>
    </header>
  )
}
