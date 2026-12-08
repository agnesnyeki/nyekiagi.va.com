import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div>
          <Logo variant="light" />
          <p className="footer-note">Stabil háttér. Több tér neked.</p>
        </div>
        <div className="footer-links">
          <span className="footer-label">Jogi információk</span>
          <Link to="/adatkezeles">Adatkezelési tájékoztató</Link>
          <Link to="/impresszum">Impresszum</Link>
        </div>
        <a className="footer-back" href="#top">Vissza az oldal tetejére ↑</a>
      </div>
      <div className="container footer-bottom"><span>© 2026 Nyéki Ágnes • Minden jog fenntartva.</span><span>Rendszerépítés <i>•</i> Automatizáció <i>•</i> Támogatás</span></div>
    </footer>
  )
}
