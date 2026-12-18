import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Header from "../Components/Header";
import Footer from "../Components/Footer";

import { fetchEvents } from "../Redux/slice/eventSlice";

import {
  FaSearch,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

function Events() {

  // Redux dispatch
  const dispatch = useDispatch();

  // Get events from Redux store
  const { events, loading, error } = useSelector(
    (state) => state.events
  );

  // Fetch events when component loads
  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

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
              <span style={{ color: "var(--primary)" }}>
                Events
              </span>
            </h1>

            <p
              className="mx-auto"
              style={{
                color: "var(--secondary-text)",
                maxWidth: "600px",
              }}
            >
              Explore exciting campus events, connect with your
              community and create unforgettable memories.
            </p>
          </div>

          {/* Search Bar */}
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

          {/* Category Filters */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {[
              "All",
              "Technical",
              "Cultural",
              "Sports",
              "Workshop",
              "Seminar",
            ].map((category, index) => (
              <button
                key={category}
                className="btn rounded-pill px-4 py-2 fw-semibold"
                style={{
                  backgroundColor:
                    index === 0 ? "var(--primary)" : "var(--white)",
                  color:
                    index === 0 ? "#FFFFFF" : "var(--dark-text)",
                  border: "1px solid var(--border)",
                }}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Events Heading */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold mb-0">
              Upcoming Events
            </h4>

            <span style={{ color: "var(--secondary-text)" }}>
              {events.length} Events
            </span>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-5">
              <div
                className="spinner-border"
                style={{ color: "var(--primary)" }}
                role="status"
              >
                <span className="visually-hidden">
                  Loading...
                </span>
              </div>

              <p className="mt-3">
                Loading events...
              </p>
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="alert alert-danger text-center">
              {error}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && events.length === 0 && (
            <div className="text-center py-5">
              <h5>No events available</h5>
              <p style={{ color: "var(--secondary-text)" }}>
                Check back later for upcoming events.
              </p>
            </div>
          )}

          {/* Events List */}
          {!loading && !error && events.length > 0 && (
            <div className="row g-4">

              {events.map((event) => (

                <div
                  className="col-md-6 col-lg-4"
                  key={event.id}
                >
                  <div
                    className="card h-100 border-0 shadow-sm overflow-hidden"
                    style={{
                      backgroundColor: "var(--white)",
                      borderRadius: "16px",
                    }}
                  >

                    {/* Event Image */}
                    <div
                      className="position-relative"
                      style={{
                        height: "210px",
                        backgroundColor: "var(--light-purple)",
                      }}
                    >
                      {event.image && (
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-100 h-100"
                          style={{ objectFit: "cover" }}
                        />
                      )}

                      {/* Category Badge */}
                      <div className="position-absolute top-0 start-0 m-3">
                        <span
                          className="badge px-3 py-2"
                          style={{
                            backgroundColor: "var(--primary)",
                            color: "#FFFFFF",
                          }}
                        >
                          {event.category}
                        </span>
                      </div>
                    </div>

                    {/* Event Details */}
                    <div className="card-body p-4">

                      <h5 className="fw-bold mb-3">
                        {event.title}
                      </h5>

                      <p
                        className="small mb-3"
                        style={{
                          color: "var(--secondary-text)",
                        }}
                      >
                        {event.description}
                      </p>

                      <div
                        className="small mb-2 d-flex align-items-center gap-2"
                        style={{
                          color: "var(--secondary-text)",
                        }}
                      >
                        <FaCalendarAlt
                          style={{ color: "var(--primary)" }}
                        />

                        {event.date}
                      </div>

                      <div
                        className="small mb-4 d-flex align-items-center gap-2"
                        style={{
                          color: "var(--secondary-text)",
                        }}
                      >
                        <FaMapMarkerAlt
                          style={{ color: "var(--primary)" }}
                        />

                        {event.venue}
                      </div>

                      <button
                        className="btn w-100 rounded-pill fw-semibold text-white"
                        style={{
                          backgroundColor: "var(--primary)",
                        }}
                      >
                        View Details
                        <FaArrowRight className="ms-2" />
                      </button>

                    </div>
                  </div>
                </div>

              ))}

            </div>
          )}

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Events;