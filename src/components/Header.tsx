import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

const links = [
  ['Szolgáltatások', 'szolgaltatasok'],
  ['Próbáld ki Jamie-t', 'jamie-demo'],
  ['Rólam', 'rolam'],
  ['GYIK', 'gyik'],
]

export default function Header() {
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
          aria-label={isMenuOpen ? 'Menü bezárása' : 'Menü megnyitása'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${isMenuOpen ? ' main-nav--open' : ''}`} aria-label="Fő navigáció">
          {links.map(([label, id]) => (
            <Link key={id} to={`/#${id}`} onClick={() => setIsMenuOpen(false)}>{label}</Link>
          ))}
          <button
            className="button button--primary header-cta"
            type="button"
            data-cal-namespace="15min"
            data-cal-link="agnes-nyeki-e9ev9d/15min"
            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
            onClick={() => setIsMenuOpen(false)}
          >
            15 perces konzultáció <ArrowUpRight size={16} />
          </button>
        </nav>
      </div>
    </header>
  )
}
