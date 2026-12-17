import React, { useState } from "react";
import {
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaHourglassHalf,
  FaPaperPlane,
  FaTimes,
} from "react-icons/fa";

function EventDetails() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="event-details-page">
      <div className="container-fluid">
        {/* EVENT INFORMATION CARD */}
        <div className="event-info-card">
          <div className="row g-4 align-items-center">
            {/* EVENT POSTER */}
            <div className="col-12 col-md-auto">
              <div className="event-poster">
                <div className="poster-placeholder">
                  <FaGraduationCap size={45} />
                </div>
              </div>
            </div>

            {/* EVENT INFORMATION */}
            <div className="col">
              <span className="event-category">Category</span>

              <h2 className="fw-bold mt-3">Event Title</h2>

              <p className="mb-3">
                Organized by <br />
                <strong>Organizer Name</strong>
              </p>

              <p className="text-muted">
                Event description will be displayed here.
              </p>

              {/* EVENT META */}
              <div className="event-meta">
                <div>
                  <FaCalendarAlt />
                  <span>Event Date</span>
                </div>

                <div>
                  <FaMapMarkerAlt />
                  <span>Event Venue</span>
                </div>

                <div>
                  <FaUsers />
                  <span>Maximum Participants</span>
                </div>

                <div>
                  <FaHourglassHalf />
                  <span>Registration Deadline</span>
                </div>
              </div>
            </div>
          </div>

          {/* APPLY BUTTON */}
          <div className="text-center mt-4">
            <button className="apply-btn" onClick={() => setShowModal(true)}>
              <FaPaperPlane className="me-2" />
              Apply Now
            </button>

            <p className="text-muted small mt-2 mb-0">
              Registration Information
            </p>
          </div>
        </div>

        {/* EVENT TABS - DESIGN ONLY */}
        <div className="event-tabs-card">
          <div className="event-tabs">
            <button className="active">About Event</button>

            <button>Rules</button>

            <button>Contact</button>
          </div>

          <div className="tab-content">
            <div className="row g-4">
              <div className="col-md-7">
                <h5 className="fw-bold">Event Description</h5>

                <p>Event description will be displayed here.</p>
              </div>

              <div className="col-md-5">
                <div className="eligibility-box">
                  <h5 className="fw-bold mb-3">Eligibility</h5>

                  <p>Eligibility information</p>
                  <p>Participation information</p>
                  <p>Requirements information</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* REGISTRATION MODAL */}
      {showModal && (
        <div
          className="registration-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="registration-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* MODAL HEADING */}
            <div className="d-flex justify-content-between align-items-start mb-4">
              <div className="text-center flex-grow-1">
                <h3 className="fw-bold">Event Registration</h3>

                <p className="text-muted small mb-0">
                  Complete the registration form below.
                </p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                <FaTimes />
              </button>
            </div>

            {/* REGISTRATION FORM DESIGN */}
            <form>
              <div className="row g-3">
                {/* FULL NAME */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Full Name</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your full name"
                  />
                </div>

                {/* STUDENT ID */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">
                    Student ID / Admission No.
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your student ID"
                  />
                </div>

                {/* DEPARTMENT */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Department</label>

                  <select className="form-select">
                    <option value="">Select department</option>
                  </select>
                </div>

                {/* BATCH */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">
                    Batch / Academic Year
                  </label>

                  <select className="form-select">
                    <option value="">Select batch</option>
                  </select>
                </div>

                {/* SEMESTER */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Semester</label>

                  <select className="form-select">
                    <option value="">Select semester</option>
                  </select>
                </div>

                {/* EMAIL */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Email</label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                  />
                </div>

                {/* PHONE */}
                <div className="col-12">
                  <label className="form-label fw-semibold">Phone Number</label>

                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              {/* SUBMIT BUTTON - DESIGN ONLY */}
              <button
                type="button"
                className="submit-registration-btn w-100 mt-4"
              >
                <FaPaperPlane className="me-2" />
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default EventDetails;
