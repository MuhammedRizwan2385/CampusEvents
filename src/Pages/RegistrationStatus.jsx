
import React from "react";
import { Container, Card, Button, Badge } from "react-bootstrap";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaTicketAlt,
  FaArrowRight,
  FaHome,
  FaRedo,
} from "react-icons/fa";

// DUMMY RESPONSE DATA
const registrationResponse = {
  success: true,
  registrationId: "REG-2026-001",
  eventName: "Tech Fest 2026",
  category: "Technology",
  date: "25 February 2026",
  venue: "College Auditorium",
  message:
    "Your application has been successfully submitted. We're excited to have you participate!",
};

function RegistrationStatus() {
  const response = registrationResponse;
  const isSuccess = response.success;

  return (
    <div
      className="min-vh-100 d-flex align-items-center py-5"
      style={{
        background: "var(--background)",
        color: "var(--dark-text)",
      }}
    >
      <Container>
        <div
          className="mx-auto"
          style={{ maxWidth: "650px" }}
        >
          <Card className="border-0 shadow rounded-5 overflow-hidden">
            {/* TOP STATUS AREA */}
            <div
              className="text-center p-4 p-md-5"
              style={{
                background: isSuccess
                  ? "rgba(22,163,74,0.08)"
                  : "rgba(220,38,38,0.08)",
              }}
            >
              <div
                className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4"
                style={{
                  width: 90,
                  height: 90,
                  background: isSuccess
                    ? "rgba(22,163,74,0.15)"
                    : "rgba(220,38,38,0.15)",
                  color: isSuccess
                    ? "var(--approved)"
                    : "var(--rejected)",
                  fontSize: 42,
                }}
              >
                {isSuccess ? <FaCheckCircle /> : <FaTimesCircle />}
              </div>

              <Badge
                pill
                className="px-3 py-2 mb-3"
                style={{
                  background: isSuccess
                    ? "var(--approved)"
                    : "var(--rejected)",
                  color: "#fff",
                }}
              >
                {isSuccess ? "APPLICATION SUCCESSFUL" : "APPLICATION FAILED"}
              </Badge>

              <h2 className="fw-bold mb-3">
                {isSuccess
                  ? "You're Registered!"
                  : "Registration Unsuccessful"}
              </h2>

              <p
                className="mb-0 mx-auto"
                style={{
                  maxWidth: 430,
                  color: "var(--secondary-text)",
                }}
              >
                {isSuccess
                  ? response.message
                  : "Unfortunately, we couldn't process your application. Please try again."}
              </p>
            </div>

            {/* REGISTRATION DETAILS */}
            <Card.Body className="p-4 p-md-5">
              <h5 className="fw-bold mb-4">
                {isSuccess ? "Registration Details" : "Application Details"}
              </h5>

              <div
                className="rounded-4 p-3 p-md-4 mb-4"
                style={{
                  background: "var(--background)",
                  border: "1px solid var(--border)",
                }}
              >
                {isSuccess && (
                  <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                    <small style={{ color: "var(--secondary-text)" }}>
                      Registration ID
                    </small>
                    <span className="fw-bold">
                      {response.registrationId}
                    </span>
                  </div>
                )}

                <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                  <small style={{ color: "var(--secondary-text)" }}>
                    Event Name
                  </small>
                  <span className="fw-semibold">{response.eventName}</span>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                  <small style={{ color: "var(--secondary-text)" }}>
                    Category
                  </small>
                  <Badge
                    style={{
                      background: "var(--light-purple)",
                      color: "var(--primary)",
                    }}
                  >
                    {response.category}
                  </Badge>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                  <small style={{ color: "var(--secondary-text)" }}>
                    <FaCalendarAlt className="me-2" />
                    Event Date
                  </small>
                  <span className="fw-semibold">{response.date}</span>
                </div>

                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                  <small style={{ color: "var(--secondary-text)" }}>
                    <FaMapMarkerAlt className="me-2" />
                    Venue
                  </small>
                  <span className="fw-semibold">{response.venue}</span>
                </div>
              </div>

              {/* SUCCESS / FAILURE MESSAGE */}
              {isSuccess ? (
                <div
                  className="rounded-3 p-3 mb-4"
                  style={{
                    background: "rgba(22,163,74,0.08)",
                    color: "var(--approved)",
                  }}
                >
                  <div className="d-flex gap-2">
                    <FaTicketAlt className="mt-1" />
                    <div>
                      <h6 className="fw-bold mb-1">
                        What's Next?
                      </h6>
                      <small>
                        Keep your registration ID safe. Check the event details
                        and contact the event coordinator if you need assistance.
                      </small>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className="rounded-3 p-3 mb-4"
                  style={{
                    background: "rgba(220,38,38,0.08)",
                    color: "var(--rejected)",
                  }}
                >
                  <div className="d-flex gap-2">
                    <FaTimesCircle className="mt-1" />
                    <div>
                      <h6 className="fw-bold mb-1">
                        What can you do?
                      </h6>
                      <small>
                        Check your submitted details and try again. If the
                        problem continues, contact the event coordinator.
                      </small>
                    </div>
                  </div>
                </div>
              )}

              {/* ACTION BUTTONS */}
              <div className="d-flex flex-column flex-sm-row gap-3">
                {isSuccess ? (
                  <Button
                    href="/events"
                    className="rounded-pill border-0 py-3 flex-grow-1"
                    style={{
                      background: "var(--primary)",
                      color: "#fff",
                    }}
                  >
                    Explore More Events <FaArrowRight className="ms-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={() => window.history.back()}
                    className="rounded-pill border-0 py-3 flex-grow-1"
                    style={{
                      background: "var(--primary)",
                      color: "#fff",
                    }}
                  >
                    <FaRedo className="me-2" /> Try Again
                  </Button>
                )}

                <Button
                  href="/"
                  variant="outline-secondary"
                  className="rounded-pill py-3 flex-grow-1"
                >
                  <FaHome className="me-2" /> Home
                </Button>
              </div>
            </Card.Body>
          </Card>

          <p
            className="text-center mt-4 small"
            style={{ color: "var(--secondary-text)" }}
          >
            Need help? Contact your college event coordinator.
          </p>
        </div>
      </Container>
    </div>
  );
}

export default RegistrationStatus;
