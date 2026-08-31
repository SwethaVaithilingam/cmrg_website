import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About the Project' },
  { to: '/assessments', label: 'Assessments' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  // <img src="/university-logo.png" alt="University Name" className="logo-placeholder" />
{/* <img src="/tamil-nadu-logo.png" alt="Government of Tamil Nadu" className="logo-placeholder logo-placeholder--gov" /> */}
  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <div className="navbar-brand">
          <img src="/assets/bdu_logo_web.jpg" alt="Bharathidasan University" className="logo-placeholder" /> 
          <img src="/assets/tamil-nadu-logo.png" alt="Government of Tamil Nadu" className="logo-placeholder logo-placeholder--gov" />
          <div className="brand-text">
            <span className="brand-title">Adolescent Mental Health Helpline Project</span>
            <span className="brand-subtitle">CMRG / Government-Funded Research Project</span>
          </div>
        </div>

        <nav className="navbar-links navbar-links--desktop" aria-label="Primary">
          <ul>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => isActive ? 'nav-link nav-link--active' : 'nav-link'}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={open ? 'mobile-menu mobile-menu--open' : 'mobile-menu'}
        aria-label="Mobile"
        aria-hidden={!open}
      >
        <ul>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) => isActive ? 'nav-link nav-link--active' : 'nav-link'}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
