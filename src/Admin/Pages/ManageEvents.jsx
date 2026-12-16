
import React, { useState, useMemo } from 'react'
import { useParams } from 'react-router-dom'
// import { useSelector } from 'react-redux'
import {
  FaSearch,
  FaCheck,
  FaTimes,
  FaEye,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa'
function ManageEvents() {

  const { eventId } = useParams()

  // Redux data - connect to your actual slices

  // const events = useSelector(
  //   (state) => state.event?.events || state.events?.events || []
  // )

  // const registrations = useSelector(
  //   (state) => state.registration?.registrations ||
  //              state.registrations?.registrations || []
  // )

  // States
  const [selectedEvent, setSelectedEvent] = useState(eventId || 'all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedRegistration, setSelectedRegistration] = useState(null)

  const rowsPerPage = 5

  // Filter registrations
  
  // const filteredRegistrations = useMemo(() => {

  //   return registrations.filter((registration) => {

  //     const matchesEvent =
  //       selectedEvent === 'all' ||
  //       String(registration.eventId) === String(selectedEvent)

  //     const matchesStatus =
  //       selectedStatus === 'all' ||
  //       registration.status?.toLowerCase() === selectedStatus.toLowerCase()

  //     const matchesSearch =
  //       registration.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //       registration.studentId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //       registration.department?.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //       registration.eventTitle?.toLowerCase().includes(searchQuery.toLowerCase())

  //     return matchesEvent && matchesStatus && matchesSearch
  //   })

  // }, [registrations, selectedEvent, selectedStatus, searchQuery])

  // Pagination

  // const totalPages = Math.ceil(filteredRegistrations.length / rowsPerPage)

  // const paginatedRegistrations = filteredRegistrations.slice(
  //   (currentPage - 1) * rowsPerPage,
  //   currentPage * rowsPerPage
  // )

  // Search

  const handleSearch = () => {
    setSearchQuery(searchTerm)
    setCurrentPage(1)
  }

  // Approve registration

  const handleApprove = (registration) => {
    // TODO: Dispatch your Redux approve-registration action here.
    console.log('Approve registration:', registration.id)
  }

  // Reject registration

  const handleReject = (registration) => {
    // TODO: Dispatch your Redux reject-registration action here.
    console.log('Reject registration:', registration.id)
  }

  // View registration

  const handleView = (registration) => {
    setSelectedRegistration(registration)
  }

  // Get event title

  // const currentEvent = events.find(
  //   (event) => String(event.id) === String(selectedEvent)
  // )


  return (
     <div
      className="container-fluid p-3 p-md-4"
      style={{
        backgroundColor: 'var(--background)',
        minHeight: '100vh',
        color: 'var(--dark-text)'
      }}
    >

      {/* Main Card */}
      <div
        className="card border-0 shadow-sm"
        style={{
          backgroundColor: 'var(--white)',
          borderRadius: '15px'
        }}
      >

        <div className="card-body p-3 p-md-4">

          {/* Heading */}
          <div className="mb-4">

            <h4 className="fw-bold mb-1">
              Registrations
            </h4>

            <p
              className="mb-0"
              style={{ color: 'var(--secondary-text)', fontSize: '14px' }}
            >
              Manage student registrations for your events
              {/* {currentEvent && ` - ${currentEvent.title}`} */}
            </p>

          </div>

          {/* Filters */}
          <div className="row g-3 align-items-end mb-4">

            {/* Event Filter */}
            <div className="col-12 col-md-4">

              <label className="form-label fw-semibold small">
                Select Event
              </label>

              <select
                className="form-select"
                value={selectedEvent}
                onChange={(e) => {
                  setSelectedEvent(e.target.value)
                  setCurrentPage(1)
                }}
              >

                <option value="all">All Events</option>

                {/* {events.map((event) => (
                  <option key={event.id} value={event.id}>
                    {event.title}
                  </option>
                ))} */}

              </select>

            </div>

            {/* Status Filter */}
            <div className="col-12 col-md-4">

              <label className="form-label fw-semibold small">
                Select Status
              </label>

              <select
                className="form-select"
                value={selectedStatus}
                onChange={(e) => {
                  setSelectedStatus(e.target.value)
                  setCurrentPage(1)
                }}
              >

                <option value="all">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>

              </select>

            </div>

            {/* Search */}
            <div className="col-12 col-md-4">

              <button
                className="btn w-100 text-white"
                style={{
                  backgroundColor: 'var(--primary)',
                  borderColor: 'var(--primary)'
                }}
                onClick={handleSearch}
              >
                <FaSearch className="me-2" />
                Search
              </button>

            </div>

          </div>

          {/* Search Input */}
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Search by student name, ID or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSearch()
              }}
            />
          </div>

          {/* Registrations Table */}
          <div className="table-responsive">

            <table className="table align-middle text-nowrap">

              <thead>
                <tr
                  style={{
                    backgroundColor: 'var(--light-purple)',
                    fontSize: '13px'
                  }}
                >
                  <th>#</th>
                  <th>Student Name</th>
                  <th>Student ID</th>
                  <th>Department</th>
                  <th>Batch</th>
                  <th>Event</th>
                  <th>Applied On</th>
                  <th>Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>

              <tbody>

                {/* Redux registration data will appear here */}
                {paginatedRegistrations.length > 0 ? (

                  paginatedRegistrations.map((registration, index) => (

                    <tr key={registration.id}>

                      <td>
                        {(currentPage - 1) * rowsPerPage + index + 1}
                      </td>

                      <td className="fw-semibold">
                        {registration.fullName}
                      </td>

                      <td>{registration.studentId}</td>

                      <td>{registration.department}</td>

                      <td>{registration.batch}</td>

                      <td>{registration.eventTitle}</td>

                      <td>
                        {registration.registrationDate
                          ? new Date(registration.registrationDate).toLocaleDateString('en-GB')
                          : '-'}
                      </td>

                      {/* Status Badge */}
                      <td>

                        <span
                          className="badge rounded-pill px-3 py-2"
                          style={{
                            backgroundColor:
                              registration.status === 'Approved'
                                ? '#DCFCE7'
                                : registration.status === 'Rejected'
                                  ? '#FEE2E2'
                                  : '#FEF3C7',

                            color:
                              registration.status === 'Approved'
                                ? '#15803D'
                                : registration.status === 'Rejected'
                                  ? '#DC2626'
                                  : '#B45309'
                          }}
                        >
                          {registration.status}
                        </span>

                      </td>

                      {/* Actions */}
                      <td>

                        <div className="d-flex justify-content-center gap-2">

                          {registration.status === 'Pending' && (

                            <>
                              <button
                                className="btn btn-sm btn-success"
                                title="Approve"
                                onClick={() => handleApprove(registration)}
                              >
                                <FaCheck />
                              </button>

                              <button
                                className="btn btn-sm btn-danger"
                                title="Reject"
                                onClick={() => handleReject(registration)}
                              >
                                <FaTimes />
                              </button>
                            </>

                          )}

                          {registration.status === 'Approved' && (

                            <button
                              className="btn btn-sm btn-primary"
                              title="View Details"
                              onClick={() => handleView(registration)}
                            >
                              <FaEye />
                            </button>

                          )}

                          {registration.status === 'Rejected' && (

                            <span className="text-muted small">
                              No actions
                            </span>

                          )}

                        </div>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="9" className="text-center py-5">
                      <p className="fw-semibold mb-1">
                        No registrations found
                      </p>
                      <small className="text-muted">
                        Student registrations will appear here.
                      </small>
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

          {/* Footer and Pagination */}
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 mt-3">

            <small style={{ color: 'var(--secondary-text)' }}>
              Showing {
                filteredRegistrations.length === 0
                  ? 0
                  : (currentPage - 1) * rowsPerPage + 1
              } to {
                Math.min(currentPage * rowsPerPage, filteredRegistrations.length)
              } of {filteredRegistrations.length} entries
            </small>

            <div className="d-flex align-items-center gap-2">

              <button
                className="btn btn-sm btn-outline-secondary"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
              >
                <FaChevronLeft />
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (

                <button
                  key={page}
                  className="btn btn-sm"
                  style={{
                    backgroundColor:
                      currentPage === page
                        ? 'var(--primary)'
                        : 'transparent',
                    color:
                      currentPage === page
                        ? 'white'
                        : 'var(--dark-text)',
                    border: '1px solid var(--border)'
                  }}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>

              ))}

              <button
                className="btn btn-sm btn-outline-secondary"
                disabled={currentPage >= totalPages || totalPages === 0}
                onClick={() => setCurrentPage((prev) => prev + 1)}
              >
                <FaChevronRight />
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* View Registration Modal */}
      {selectedRegistration && (

        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center p-3"
          style={{
            backgroundColor: 'rgba(0,0,0,0.6)',
            zIndex: 2000
          }}
          onClick={() => setSelectedRegistration(null)}
        >

          <div
            className="card shadow border-0"
            style={{
              width: '100%',
              maxWidth: '500px',
              backgroundColor: 'var(--white)',
              borderRadius: '15px'
            }}
            onClick={(e) => e.stopPropagation()}
          >

            <div className="card-body p-4">

              <div className="d-flex justify-content-between align-items-center mb-4">

                <h5 className="fw-bold mb-0">
                  Registration Details
                </h5>

                <button
                  className="btn btn-sm btn-light"
                  onClick={() => setSelectedRegistration(null)}
                >
                  <FaTimes />
                </button>

              </div>

              <div className="mb-3">
                <small className="text-muted">Student Name</small>
                <h6>{selectedRegistration.fullName}</h6>
              </div>

              <div className="mb-3">
                <small className="text-muted">Student ID</small>
                <h6>{selectedRegistration.studentId}</h6>
              </div>

              <div className="mb-3">
                <small className="text-muted">Department</small>
                <h6>{selectedRegistration.department}</h6>
              </div>

              <div className="mb-3">
                <small className="text-muted">Batch</small>
                <h6>{selectedRegistration.batch}</h6>
              </div>

              <div className="mb-3">
                <small className="text-muted">Semester</small>
                <h6>{selectedRegistration.semester}</h6>
              </div>

              <div className="mb-3">
                <small className="text-muted">Email</small>
                <h6>{selectedRegistration.email}</h6>
              </div>

              <div className="mb-3">
                <small className="text-muted">Phone</small>
                <h6>{selectedRegistration.phone}</h6>
              </div>

              <div className="mb-3">
                <small className="text-muted">Event</small>
                <h6>{selectedRegistration.eventTitle}</h6>
              </div>

              <div className="mb-3">
                <small className="text-muted">Status</small>
                <span className="badge bg-success ms-2">
                  {selectedRegistration.status}
                </span>
              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  )
}

export default ManageEvents