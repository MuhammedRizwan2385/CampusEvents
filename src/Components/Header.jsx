
import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaGraduationCap, FaBars, FaTimes } from 'react-icons/fa'

function Header() {

    const [menuOpen, setMenuOpen] = useState(false)
    const location = useLocation()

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
                    <FaGraduationCap size={36} style={{ color: '#55209A' }} />

                    <span className="fw-bold fs-4">
                        <span style={{ color: '#17112F' }}>Campus</span>
                        <span style={{ color: '#6322A5' }}>Events</span>
                    </span>
                </Link>

                {/* Mobile toggle */}
                <button
                    className="navbar-toggler border-0 shadow-none"
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>

                {/* Navigation links */}
                <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>

                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">

                        {navLinks.map((link) => (
                            <li className="nav-item" key={link.path}>
                                <Link
                                    to={link.path}
                                    className="nav-link fw-semibold"
                                    style={{
                                        color: location.pathname === link.path
                                            ? '#6322A5'
                                            : '#29213A'
                                    }}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}

                        <li className="nav-item mt-2 mt-lg-0">
                            <Link
                                to="/admin/login"
                                className="btn text-white rounded-pill px-4 fw-semibold"
                                style={{ backgroundColor: '#6322A5' }}
                                onClick={() => setMenuOpen(false)}
                            >
                                Admin Login
                            </Link>
                        </li>

                    </ul>
                </div>

            </div>
        </nav>
    )
}

export default Header
