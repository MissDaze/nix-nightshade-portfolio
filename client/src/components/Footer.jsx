import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <span className="footer-brand">Nix Nightshade</span>
        <span className="footer-sep" aria-hidden="true">·</span>
        <ul className="footer-links">
          <li><Link to="/privacy">Privacy</Link></li>
          <li><Link to="/cookies">Cookies</Link></li>
          <li><Link to="/terms">Terms</Link></li>
        </ul>
      </div>
    </footer>
  )
}
