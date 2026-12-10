import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import LanguageToggle from './LanguageToggle'
import Logo from './Logo'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div>
          <Logo variant="light" />
          <p className="footer-note">{t.footer.note}</p>
        </div>
        <div className="footer-links">
          <span className="footer-label">{t.footer.legalLabel}</span>
          <Link to="/adatkezeles">{t.footer.privacy}</Link>
          <Link to="/impresszum">{t.footer.imprint}</Link>
        </div>
        <a className="footer-back" href="#top">{t.footer.backToTop} ↑</a>
      </div>
      <div className="container footer-bottom"><span>© 2026 Nyéki Ágnes • {t.footer.copyright}</span><span>{t.brand.tagline} <i>•</i> {t.brand.automation} <i>•</i> {t.brand.support}</span><LanguageToggle /></div>
    </footer>
  )
}
