import React from "react";
import Header from "../Components/Header";
import {
  FaSearch,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

function Events() {
  return (
    <>
      <Header />

      <div
        className="py-5"
        style={{
          backgroundColor: "var(--background)",
          minHeight: "100vh",
        }}
      >
        <div className="container">
          {/* Page Heading */}
          <div className="text-center mb-5">
            <span
              className="badge rounded-pill px-3 py-2 mb-3"
              style={{
                backgroundColor: "var(--light-purple)",
                color: "var(--primary)",
              }}
            >
              CAMPUS EVENTS
            </span>

            <h1 className="fw-bold display-5 mb-3">
              Discover Amazing{" "}
              <span style={{ color: "var(--primary)" }}>Events</span>
            </h1>

            <p
              className="mx-auto"
              style={{
                color: "var(--secondary-text)",
                maxWidth: "600px",
              }}
            >
              Explore exciting campus events, connect with your community and
              create unforgettable memories.
            </p>
          </div>

          {/* Search Bar Design */}
          <div className="row justify-content-center mb-4">
            <div className="col-lg-7">
              <div
                className="input-group p-2 rounded-pill shadow-sm"
                style={{
                  backgroundColor: "var(--white)",
                  border: "1px solid var(--border)",
                }}
              >
                <span className="input-group-text bg-transparent border-0 ps-3">
                  <FaSearch style={{ color: "var(--primary)" }} />
                </span>

                <input
                  type="text"
                  className="form-control border-0 shadow-none bg-transparent"
                  placeholder="Search events..."
                />

                <button
                  className="btn text-white rounded-pill px-4"
                  style={{ backgroundColor: "var(--primary)" }}
                >
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Design */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            <button
              className="btn rounded-pill px-4 py-2 fw-semibold"
              style={{
                backgroundColor: "var(--primary)",
                color: "#FFFFFF",
                border: "1px solid var(--border)",
              }}
            >
              All
            </button>

            <button
              className="btn rounded-pill px-4 py-2 fw-semibold"
              style={{
                backgroundColor: "var(--white)",
                color: "var(--dark-text)",
                border: "1px solid var(--border)",
              }}
            >
              Technical
            </button>

            <button
              className="btn rounded-pill px-4 py-2 fw-semibold"
              style={{
                backgroundColor: "var(--white)",
                color: "var(--dark-text)",
                border: "1px solid var(--border)",
              }}
            >
              Cultural
            </button>

            <button
              className="btn rounded-pill px-4 py-2 fw-semibold"
              style={{
                backgroundColor: "var(--white)",
                color: "var(--dark-text)",
                border: "1px solid var(--border)",
              }}
            >
              Sports
            </button>

            <button
              className="btn rounded-pill px-4 py-2 fw-semibold"
              style={{
                backgroundColor: "var(--white)",
                color: "var(--dark-text)",
                border: "1px solid var(--border)",
              }}
            >
              Workshop
            </button>

            <button
              className="btn rounded-pill px-4 py-2 fw-semibold"
              style={{
                backgroundColor: "var(--white)",
                color: "var(--dark-text)",
                border: "1px solid var(--border)",
              }}
            >
              Seminar
            </button>
          </div>

          {/* Events Section Heading */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold mb-0">Upcoming Events</h4>

            <span style={{ color: "var(--secondary-text)" }}>Events</span>
          </div>

          {/* Event Card Design - Single Reusable Template */}
          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div
                className="card h-100 border-0 shadow-sm overflow-hidden"
                style={{
                  backgroundColor: "var(--white)",
                  borderRadius: "16px",
                }}
              >
                {/* Event Image Placeholder */}
                <div
                  className="position-relative"
                  style={{
                    height: "210px",
                    backgroundColor: "var(--light-purple)",
                  }}
                >
                  <div className="position-absolute top-0 start-0 m-3">
                    <span
                      className="badge px-3 py-2"
                      style={{
                        backgroundColor: "var(--primary)",
                        color: "#FFFFFF",
                      }}
                    >
                      Category
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">Event Title</h5>

                  <p
                    className="small mb-3"
                    style={{ color: "var(--secondary-text)" }}
                  >
                    Event description will be displayed here.
                  </p>

                  <div
                    className="small mb-2 d-flex align-items-center gap-2"
                    style={{ color: "var(--secondary-text)" }}
                  >
                    <FaCalendarAlt style={{ color: "var(--primary)" }} />
                    Event Date
                  </div>

                  <div
                    className="small mb-4 d-flex align-items-center gap-2"
                    style={{ color: "var(--secondary-text)" }}
                  >
                    <FaMapMarkerAlt style={{ color: "var(--primary)" }} />
                    Event Venue
                  </div>

                  <button
                    className="btn w-100 rounded-pill fw-semibold text-white"
                    style={{ backgroundColor: "var(--primary)" }}
                  >
                    View Details <FaArrowRight className="ms-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Events;
