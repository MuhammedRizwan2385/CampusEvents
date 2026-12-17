
import React from "react";
import { Container, Card, Button, Badge } from "react-bootstrap";
import {
  FaCheckCircle,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaTicketAlt,
  FaArrowRight,
  FaHome,
} from "react-icons/fa";

const RegistrationStatus = () => {
  return (
    <div
      className="min-vh-100 d-flex align-items-center py-5"
      style={{
        background: "var(--background)",
        color: "var(--dark-text)",
      }}
    >
      <Container>
        <div className="mx-auto" style={{ maxWidth: "650px" }}>
          <Card className="border-0 shadow rounded-5 overflow-hidden">

            {/* TOP STATUS AREA */}
            <div
              className="text-center p-4 p-md-5"
              style={{
                background: "rgba(22,163,74,0.08)",
              }}
            >
              <div
                className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4"
                style={{
                  width: 90,
                  height: 90,
                  background: "rgba(22,163,74,0.15)",
                  color: "var(--approved)",
                  fontSize: 42,
                }}
              >
                <FaCheckCircle />
              </div>

              <Badge
                pill
                className="px-3 py-2 mb-3"
                style={{
                  background: "var(--approved)",
                  color: "#fff",
                }}
              >
                REGISTRATION STATUS
              </Badge>

              <h2 className="fw-bold mb-3">
                Registration Status
              </h2>

              <p
                className="mb-0 mx-auto"
                style={{
                  maxWidth: 430,
                  color: "var(--secondary-text)",
                }}
              >
                Your registration status and event information
                will be displayed here.
              </p>
            </div>

            {/* REGISTRATION DETAILS */}
            <Card.Body className="p-4 p-md-5">
              <h5 className="fw-bold mb-4">
                Registration Details
              </h5>

              <div
                className="rounded-4 p-3 p-md-4 mb-4"
                style={{
                  background: "var(--background)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                  <small style={{ color: "var(--secondary-text)" }}>
                    Registration ID
                  </small>
                  <span className="fw-bold">—</span>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                  <small style={{ color: "var(--secondary-text)" }}>
                    Event Name
                  </small>
                  <span className="fw-semibold">—</span>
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
                    —
                  </Badge>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                  <small style={{ color: "var(--secondary-text)" }}>
                    <FaCalendarAlt className="me-2" />
                    Event Date
                  </small>
                  <span className="fw-semibold">—</span>
                </div>

                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                  <small style={{ color: "var(--secondary-text)" }}>
                    <FaMapMarkerAlt className="me-2" />
                    Venue
                  </small>
                  <span className="fw-semibold">—</span>
                </div>
              </div>

              {/* INFORMATION SECTION */}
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
                      Important registration information and
                      further instructions will appear here.
                    </small>
                  </div>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="d-flex flex-column flex-sm-row gap-3">
                <Button
                  className="rounded-pill border-0 py-3 flex-grow-1"
                  style={{
                    background: "var(--primary)",
                    color: "#fff",
                  }}
                >
                  Explore More Events <FaArrowRight className="ms-2" />
                </Button>

                <Button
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
};

export default RegistrationStatus;
