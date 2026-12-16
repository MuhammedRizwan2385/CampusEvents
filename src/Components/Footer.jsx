import React from 'react'
import { FaGraduationCap, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { MdOutlineEmail } from 'react-icons/md';
import { FiPhone } from 'react-icons/fi';


function Footer() {
  return (
    <div>
         <footer
      style={{
        backgroundColor: '#1E1548',
        color: '#FFFFFF',
        padding: '48px 0',
        fontFamily: 'sans-serif',
      }}
    >
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center mb-3">
              <FaGraduationCap size={28} style={{ marginRight: '10px' }} />
              <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>
                CampusEvents
              </span>
            </div>
            <p style={{ color: '#D1D5DB', fontSize: '0.9rem', margin: 0 }}>
              College Event Management Platform
            </p>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6
              style={{
                fontWeight: '700',
                fontSize: '0.95rem',
                marginBottom: '16px',
              }}
            >
              Quick Links
            </h6>
            <ul className="list-unstyled" style={{ fontSize: '0.9rem' }}>
              <li className="mb-2">
                <a
                  href="#home"
                  style={{ color: '#E5E7EB', textDecoration: 'none' }}
                >
                  Home
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#events"
                  style={{ color: '#E5E7EB', textDecoration: 'none' }}
                >
                  Events
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#departments"
                  style={{ color: '#E5E7EB', textDecoration: 'none' }}
                >
                  Departments
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#about"
                  style={{ color: '#E5E7EB', textDecoration: 'none' }}
                >
                  About
                </a>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6
              style={{
                fontWeight: '700',
                fontSize: '0.95rem',
                marginBottom: '16px',
              }}
            >
              Departments
            </h6>
            <ul className="list-unstyled" style={{ fontSize: '0.9rem' }}>
              <li className="mb-2">
                <a
                  href="#cs"
                  style={{ color: '#E5E7EB', textDecoration: 'none' }}
                >
                  Computer Science
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#commerce"
                  style={{ color: '#E5E7EB', textDecoration: 'none' }}
                >
                  Commerce
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#electronics"
                  style={{ color: '#E5E7EB', textDecoration: 'none' }}
                >
                  Electronics
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="#mechanical"
                  style={{ color: '#E5E7EB', textDecoration: 'none' }}
                >
                  Mechanical
                </a>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6
              style={{
                fontWeight: '700',
                fontSize: '0.95rem',
                marginBottom: '16px',
              }}
            >
              Contact
            </h6>
            <div
              className="d-flex align-items-center mb-2"
              style={{ fontSize: '0.9rem', color: '#E5E7EB' }}
            >
              <MdOutlineEmail
                size={18}
                style={{ marginRight: '10px', flexShrink: 0 }}
              />
              <span>events@college.ac.in</span>
            </div>
            <div
              className="d-flex align-items-center mb-3"
              style={{ fontSize: '0.9rem', color: '#E5E7EB' }}
            >
              <FiPhone
                size={16}
                style={{ marginRight: '10px', flexShrink: 0 }}
              />
              <span>+91 98765 43210</span>
            </div>

            <div className="d-flex gap-2 mt-3">
              <a
                href="#instagram"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                }}
              >
                <FaInstagram size={16} />
              </a>

              <a
                href="#youtube"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                }}
              >
                <FaYoutube size={16} />
              </a>

              <a
                href="#twitter"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                }}
              >
                <FaXTwitter size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </div>
  )
}

export default Footer