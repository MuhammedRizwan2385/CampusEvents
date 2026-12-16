
import React from 'react'
import { FaGraduationCap } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'

function Sidebar() {

  const menuItems = [
    { name: "Dashboard", path: '/admin/dashboard' },
    { name: "Events", path: '/events' },
    { name: "Registrations", path: '/admin/manageevents' },
    { name: "Logout", path: '/' },
  ]

  const closeSidebar = () => {
    document.body.classList.remove('CampusEvents-sidebar-open')
  }

  return (
    <>
      <div
        className="CampusEvents-sidebar text-white p-3"
        style={{ backgroundColor: 'var(--navy)' }}
      >

        {/* Sidebar Header */}
        <div className="d-flex justify-content-between align-items-start mb-4">

          {/* Logo and Subheading */}
          <div>

            <div className="d-flex align-items-center gap-2">

              <FaGraduationCap
                size={38}
                style={{ color: 'var(--gold)' }}
              />

              <span className="fw-bold fs-4">
                <span style={{ color: 'var(--white)' }}>Campus</span>
                <span style={{ color: 'var(--gold)' }}>Events</span>
              </span>

            </div>

            {/* Admin Portal Subheading */}
            <div
              className="text-white ms-5"
            >
              Admin Portal
            </div>

          </div>

          {/* Mobile Close Button */}
          <button
            className="btn-close btn-close-white d-md-none"
            onClick={closeSidebar}
            aria-label="Close sidebar"
          ></button>

        </div>

        {/* Menu Items */}
        <ul className="nav flex-column">

          {menuItems.map((item) => (

            <li className="mb-2 nav-item" key={item.path}>

              <NavLink
                to={item.path}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `nav-link text-white rounded ${
                    isActive ? 'bg-warning' : ''
                  }`
                }
              >
                {item.name}
              </NavLink>

            </li>

          ))}

        </ul>

      </div>

      {/* Mobile Backdrop */}
      <div
        className="sidebar-backdrop"
        onClick={closeSidebar}
      ></div>
    </>
  )
}

export default Sidebar
