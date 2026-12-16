
import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
// import { useSelector } from 'react-redux'
import {
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaHourglassHalf,
  FaPaperPlane,
  FaTimes
} from 'react-icons/fa'



function EventDetails() {

  const { id } = useParams()
  const navigate = useNavigate()

  // Get events from Redux

  // const events = useSelector(
  //   (state) => state.event?.events || state.events?.events || []
  // )

  // Find selected event

  // const event = events.find(
  //   (item) => String(item.id) === String(id)
  // )

  const [activeTab, setActiveTab] = useState('about')
  const [showModal, setShowModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)

  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    department: '',
    batch: '',
    semester: '',
    email: '',
    phone: ''
  })

  // Date formatting
  const formatDate = (date) => {
    if (!date) return 'Not specified'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) return date

    return parsedDate.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  // Open registration modal
  const openModal = () => {
    setMessage('')
    setSuccess(false)
    setShowModal(true)
  }

  // Close registration modal
  const closeModal = () => {
    if (submitting) return
    setShowModal(false)
    setMessage('')
  }

  // Submit registration

  // const handleSubmit = async (e) => {
  //   e.preventDefault()

  //   if (!event) return

  //   const registeredCount = Number(event.registeredCount || 0)
  //   const capacity = Number(event.capacity || event.maxParticipants || 0)

  //   if (capacity > 0 && registeredCount >= capacity) {
  //     setMessage('Sorry! All seats are filled.')
  //     return
  //   }

  //   try {
  //     setSubmitting(true)
  //     setMessage('')

  //     const registrationData = {
  //       eventId: event.id,
  //       eventTitle: event.title,
  //       ...formData,
  //       registrationDate: new Date().toISOString(),
  //       status: 'Registered'
  //     }

  //     // Save registration in JSON Server

  //     await axiosInstance.post(
  //       'registrations',
  //       registrationData
  //     )

  //     // Update registered count
  //     await axiosInstance.patch(
  //       `events/${event.id}`,
  //       {
  //         registeredCount: registeredCount + 1
  //       }
  //     )

  //     setSuccess(true)
  //     setMessage('Registration successful!')

  //     setFormData({
  //       fullName: '',
  //       studentId: '',
  //       department: '',
  //       batch: '',
  //       semester: '',
  //       email: '',
  //       phone: ''
  //     })

  //   } catch (error) {
  //     console.error('Registration error:', error)
  //     setMessage('Something went wrong. Please try again.')
  //   } finally {
  //     setSubmitting(false)
  //   }
  // }

  
  // Event not found
  if (!event) {
    return (
      <div className="container py-5 text-center">
        <h3>Event Not Found</h3>
        <p className="text-muted">
          The event may have been removed or is unavailable.
        </p>

        <button
          className="btn btn-primary"
          onClick={() => navigate('/events')}
        >
          Back to Events
        </button>
      </div>
    )
  }

  const poster = event.poster || event.imageUrl || event.image

  const capacity = Number(
    event.capacity || event.maxParticipants || 0
  )

  const registeredCount = Number(event.registeredCount || 0)

  const availableSeats = Math.max(
    0,
    capacity - registeredCount
  )

  const isFull = capacity > 0 && availableSeats === 0

  return (
    <div className="event-details-page">

      <div className="container-fluid">

        {/* Event Information Card */}
        <div className="event-info-card">

          <div className="row g-4 align-items-center">

            {/* Event Poster */}
            <div className="col-12 col-md-auto">

              <div className="event-poster">

                {poster ? (
                  <img
                    src={poster}
                    alt={event.title}
                  />
                ) : (
                  <div className="poster-placeholder">
                    <FaGraduationCap size={45} />
                    <h4>{event.title}</h4>
                  </div>
                )}

              </div>

            </div>

            {/* Event Information */}
            <div className="col">

              <span className="event-category">
                {event.category || 'General'}
              </span>

              <h2 className="fw-bold mt-3">
                {event.title}
              </h2>

              <p className="mb-3">
                Organized by <br />
                <strong>
                  {event.organizer || 'College Administration'}
                </strong>
              </p>

              <p className="text-muted">
                {event.description}
              </p>

              {/* Event Meta Information */}
              <div className="event-meta">

                <div>
                  <FaCalendarAlt />
                  <span>{formatDate(event.date)}</span>
                </div>

                <div>
                  <FaMapMarkerAlt />
                  <span>
                    {event.venue || 'Venue not specified'}
                  </span>
                </div>

                <div>
                  <FaUsers />
                  <span>
                    Max Participants: {capacity || 'Not specified'}
                  </span>
                </div>

                <div>
                  <FaHourglassHalf />
                  <span>
                    Registration Deadline: {
                      formatDate(event.registrationDeadline)
                    }
                  </span>
                </div>

              </div>

            </div>

          </div>

          {/* Apply Button */}
          <div className="text-center mt-4">

            <button
              className="apply-btn"
              onClick={openModal}
              disabled={isFull}
            >
              <FaPaperPlane className="me-2" />
              {isFull ? 'Registration Full' : 'Apply Now'}
            </button>

            <p className="text-muted small mt-2 mb-0">
              {capacity
                ? `${availableSeats} seats available`
                : 'Registration available'}
            </p>

          </div>

        </div>

        {/* Event Tabs */}
        <div className="event-tabs-card">

          <div className="event-tabs">

            <button
              className={activeTab === 'about' ? 'active' : ''}
              onClick={() => setActiveTab('about')}
            >
              About Event
            </button>

            <button
              className={activeTab === 'rules' ? 'active' : ''}
              onClick={() => setActiveTab('rules')}
            >
              Rules
            </button>

            <button
              className={activeTab === 'contact' ? 'active' : ''}
              onClick={() => setActiveTab('contact')}
            >
              Contact
            </button>

          </div>

          <div className="tab-content">

            {/* About Event */}
            {activeTab === 'about' && (

              <div className="row g-4">

                <div className="col-md-7">

                  <h5 className="fw-bold">
                    Event Description
                  </h5>

                  <p>{event.description}</p>

                </div>

                <div className="col-md-5">

                  <div className="eligibility-box">

                    <h5 className="fw-bold mb-3">
                      Eligibility
                    </h5>

                    <p>✓ Open to eligible college students.</p>
                    <p>✓ Individual or team participation.</p>
                    <p>✓ Valid college ID required.</p>

                  </div>

                </div>

              </div>

            )}

            {/* Rules */}
            {activeTab === 'rules' && (

              <div>

                <h5 className="fw-bold mb-3">
                  Event Rules
                </h5>

                {Array.isArray(event.rules) && event.rules.length > 0 ? (

                  <ul>
                    {event.rules.map((rule, index) => (
                      <li key={index} className="mb-2">
                        {rule}
                      </li>
                    ))}
                  </ul>

                ) : (
                  <p className="text-muted">
                    No specific rules have been added yet.
                  </p>
                )}

              </div>

            )}

            {/* Contact */}
            {activeTab === 'contact' && (

              <div>

                <h5 className="fw-bold mb-3">
                  Contact Information
                </h5>

                <p>
                  <strong>Organizer:</strong>{' '}
                  {event.organizer || 'College Administration'}
                </p>

                <p>
                  <strong>Email:</strong>{' '}
                  {event.contact || 'Contact information unavailable'}
                </p>

              </div>

            )}

          </div>

        </div>

      </div>

      {/* Registration Modal */}
      {showModal && (

        <div
          className="registration-overlay"
          onClick={closeModal}
        >

          <div
            className="registration-modal"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Heading */}
            <div className="d-flex justify-content-between align-items-start mb-4">

              <div className="text-center flex-grow-1">

                <h3 className="fw-bold">
                  Event Registration
                </h3>

                <p className="text-muted small mb-0">
                  Fill in your details to apply for {event.title}
                </p>

              </div>

              <button
                type="button"
                className="modal-close"
                onClick={closeModal}
                disabled={submitting}
              >
                <FaTimes />
              </button>

            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit}>

              <div className="row g-3">

                {/* Full Name */}
                <div className="col-12 col-md-6">

                  <label className="form-label fw-semibold">
                    Full Name <span className="text-danger">*</span>
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* Student ID */}
                <div className="col-12 col-md-6">

                  <label className="form-label fw-semibold">
                    Student ID / Admission No. <span className="text-danger">*</span>
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    name="studentId"
                    placeholder="e.g., CS2024001"
                    value={formData.studentId}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* Department */}
                <div className="col-12 col-md-6">

                  <label className="form-label fw-semibold">
                    Department <span className="text-danger">*</span>
                  </label>

                  <select
                    className="form-select"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select department</option>
                    <option value="CSE">Computer Science</option>
                    <option value="ECE">Electronics</option>
                    <option value="EEE">Electrical</option>
                    <option value="ME">Mechanical</option>
                    <option value="CE">Civil</option>
                    <option value="Other">Other</option>
                  </select>

                </div>

                {/* Batch */}
                <div className="col-12 col-md-6">

                  <label className="form-label fw-semibold">
                    Batch / Academic Year <span className="text-danger">*</span>
                  </label>

                  <select
                    className="form-select"
                    name="batch"
                    value={formData.batch}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select batch</option>
                    <option value="2022-2026">2022-2026</option>
                    <option value="2023-2027">2023-2027</option>
                    <option value="2024-2028">2024-2028</option>
                    <option value="2025-2029">2025-2029</option>
                    <option value="2026-2030">2026-2030</option>
                  </select>

                </div>

                {/* Semester */}
                <div className="col-12 col-md-6">

                  <label className="form-label fw-semibold">
                    Semester <span className="text-danger">*</span>
                  </label>

                  <select
                    className="form-select"
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select semester</option>

                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <option key={sem} value={sem}>
                        Semester {sem}
                      </option>
                    ))}

                  </select>

                </div>

                {/* Email */}
                <div className="col-12 col-md-6">

                  <label className="form-label fw-semibold">
                    Email <span className="text-danger">*</span>
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* Phone */}
                <div className="col-12">

                  <label className="form-label fw-semibold">
                    Phone Number <span className="text-danger">*</span>
                  </label>

                  <input
                    type="tel"
                    className="form-control"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    title="Enter a valid 10-digit phone number"
                    required
                  />

                </div>

              </div>

              {/* Success / Error Message */}
              {message && (

                <div className={`alert mt-3 mb-0 ${success ? 'alert-success' : 'alert-danger'}`}>
                  {message}
                </div>

              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="submit-registration-btn w-100 mt-4"
                disabled={submitting || success}
              >
                <FaPaperPlane className="me-2" />

                {submitting
                  ? 'Submitting...'
                  : success
                    ? 'Application Submitted'
                    : 'Submit Application'}

              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  )
}

export default EventDetails
