import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const active = (path) => {
    if (path === '/pieces') return location.pathname.startsWith('/pieces')
    return location.pathname === path
  }

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <Link to="/" className="nav-brand">Nix Nightshade</Link>

          <ul className="nav-links">
            <li><Link to="/pieces" className={active('/pieces') ? 'active' : ''}>Pieces</Link></li>
            <li><Link to="/hire"   className={active('/hire')   ? 'active' : ''}>Hire Me</Link></li>
            <li><Link to="/about"  className={active('/about')  ? 'active' : ''}>About</Link></li>
          </ul>

          <button
            className={`nav-hamburger${open ? ' open' : ''}`}
            onClick={() => setOpen(v => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {open && (
        <div className="nav-overlay" role="dialog" aria-modal="true">
          <Link to="/">Home</Link>
          <Link to="/pieces">Pieces</Link>
          <Link to="/hire">Hire Me</Link>
          <Link to="/about">About</Link>
        </div>
      )}
    </>
  )
}
