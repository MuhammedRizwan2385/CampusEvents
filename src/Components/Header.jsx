
import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaGraduationCap, FaBars, FaTimes } from 'react-icons/fa'
import { FaSun, FaMoon } from 'react-icons/fa'
import { useTheme } from '../Context/ThemeContext'

function Header() {

  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { theme, toggleTheme } = useTheme()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
    { name: 'About', path: '/about' }
  ]

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top py-3">
      <div className="container">

        {/* Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
          <FaGraduationCap
            size={38}
            style={{ color: 'var(--primary)' }}
          />

          <span className="fw-bold fs-4">
            <span style={{ color: 'var(--dark-text)' }}>Campus</span>
            <span style={{ color: 'var(--primary)' }}>Events</span>
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>

        {/* Navigation Links */}
        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>

          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">

            {navLinks.map((link) => (
              <li className="nav-item" key={link.path}>
                <Link
                  to={link.path}
                  className="nav-link fw-semibold"
                  style={{
                    color: location.pathname === link.path
                      ? 'var(--primary)'
                      : 'var(--dark-text)'
                  }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}

            {/* Admin Login */}
            <li className="nav-item mt-2 mt-lg-0">
              <Link
                to="/admin/login"
                className="btn text-white rounded-pill px-4 py-2 fw-semibold"
                style={{
                  backgroundColor: 'var(--primary)',
                  color: '#FFFFFF',
                  border: 'none'
                }}
                onClick={() => setMenuOpen(false)}
              >
                Admin Login
              </Link>
            </li>
            <li className="nav-item mt-2 mt-lg-0">
              <button
                onClick={toggleTheme}
                className="btn rounded-circle border-0 ms-lg-2"
                style={{
                  backgroundColor: 'var(--light-purple)',
                  color: 'var(--primary)',
                  width: '42px',
                  height: '42px'
                }}
                aria-label="Toggle theme"
                title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                {theme === 'light' ? <FaMoon /> : <FaSun />}
              </button>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Header
