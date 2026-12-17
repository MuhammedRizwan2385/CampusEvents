
import React from "react";
import { Link } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Badge,
  Button,
} from "react-bootstrap";

import {
  FaCalendarAlt,
  FaUsers,
  FaCheckCircle,
  FaClock,
  FaPlus,
  FaBell,
  FaArrowRight,
  FaEdit,
  FaTrashAlt,
  FaChartLine,
} from "react-icons/fa";

import Sidebar from "../Components/Sidebar";

function Dashboard() {
  return (
    <Container
      fluid
      className="p-0"
      style={{
        background: "#F7F8FC",
        minHeight: "100vh",
      }}
    >
      <Row className="g-0">
        {/* SIDEBAR */}
        <Col md={2} className="p-0">
          <Sidebar />
        </Col>

        {/* MAIN CONTENT */}
        <Col md={10} className="p-3 p-lg-4 p-xl-5">

          {/* TOP NAVIGATION */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h4 className="fw-bold mb-1">Dashboard</h4>
              <small className="text-secondary">
                Manage your campus activities and events
              </small>
            </div>

            <div className="d-flex align-items-center gap-3">
              <button className="btn bg-white border rounded-circle p-2">
                <FaBell />
              </button>

              <div className="d-flex align-items-center gap-2">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white"
                  style={{
                    width: 40,
                    height: 40,
                    background: "#6D28D9",
                  }}
                >
                  CS
                </div>

                <div className="d-none d-sm-block">
                  <small className="fw-bold d-block">
                    Department Admin
                  </small>
                  <small className="text-secondary">
                    Administrator
                  </small>
                </div>
              </div>
            </div>
          </div>

          {/* WELCOME BANNER */}
          <Card
            className="border-0 rounded-4 mb-4 overflow-hidden"
            style={{
              background: "linear-gradient(115deg, #24134F, #6D28D9)",
              color: "#FFFFFF",
            }}
          >
            <Card.Body className="p-4 p-md-5">
              <Row className="align-items-center g-4">
                <Col md={8}>
                  <Badge
                    className="rounded-pill px-3 py-2 mb-3"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                    }}
                  >
                    ADMIN WORKSPACE
                  </Badge>

                  <h2 className="fw-bold mb-2">
                    Welcome Back, Admin!
                  </h2>

                  <p className="mb-0" style={{ color: "#E4D9FF" }}>
                    Everything you need to manage and organize your campus
                    events in one place.
                  </p>
                </Col>

                <Col md={4} className="text-md-end">
                  <Button
                    as={Link}
                    to="/admin/manage-events"
                    className="rounded-pill px-4 py-3 border-0 fw-semibold"
                    style={{
                      background: "#FFFFFF",
                      color: "#5422A5",
                    }}
                  >
                    <FaPlus className="me-2" />
                    Create New Event
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* STATISTICS */}
          <Row className="g-3 mb-4">
            <Col sm={6} xl={3}>
              <Card className="border-0 shadow-sm rounded-4 h-100">
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div
                      className="rounded-3 p-3"
                      style={{ background: "#F0E9FF", color: "#6D28D9" }}
                    >
                      <FaCalendarAlt size={20} />
                    </div>
                    <small className="text-secondary">OVERVIEW</small>
                  </div>
                  <h3 className="fw-bold mb-1">—</h3>
                  <p className="text-secondary mb-0 small">Total Events</p>
                </Card.Body>
              </Card>
            </Col>

            <Col sm={6} xl={3}>
              <Card className="border-0 shadow-sm rounded-4 h-100">
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div
                      className="rounded-3 p-3"
                      style={{ background: "#E5F7EF", color: "#15965C" }}
                    >
                      <FaUsers size={20} />
                    </div>
                    <small className="text-secondary">OVERVIEW</small>
                  </div>
                  <h3 className="fw-bold mb-1">—</h3>
                  <p className="text-secondary mb-0 small">Registrations</p>
                </Card.Body>
              </Card>
            </Col>

            <Col sm={6} xl={3}>
              <Card className="border-0 shadow-sm rounded-4 h-100">
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div
                      className="rounded-3 p-3"
                      style={{ background: "#E8F1FF", color: "#3478D4" }}
                    >
                      <FaCheckCircle size={20} />
                    </div>
                    <small className="text-secondary">OVERVIEW</small>
                  </div>
                  <h3 className="fw-bold mb-1">—</h3>
                  <p className="text-secondary mb-0 small">Approved</p>
                </Card.Body>
              </Card>
            </Col>

            <Col sm={6} xl={3}>
              <Card className="border-0 shadow-sm rounded-4 h-100">
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div
                      className="rounded-3 p-3"
                      style={{ background: "#FFF3E5", color: "#E28B27" }}
                    >
                      <FaClock size={20} />
                    </div>
                    <small className="text-secondary">OVERVIEW</small>
                  </div>
                  <h3 className="fw-bold mb-1">—</h3>
                  <p className="text-secondary mb-0 small">Pending</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* MAIN DASHBOARD AREA */}
          <Row className="g-4">

            {/* RECENT EVENTS */}
            <Col xl={8}>
              <Card className="border-0 shadow-sm rounded-4 h-100">
                <Card.Body className="p-3 p-md-4">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                      <h5 className="fw-bold mb-1">Recent Events</h5>
                      <small className="text-secondary">
                        Your latest campus activities
                      </small>
                    </div>

                    <Button
                      as={Link}
                      to="/admin/manage-events"
                      variant="light"
                      className="rounded-pill px-3 small fw-semibold"
                    >
                      View All <FaArrowRight className="ms-1" />
                    </Button>
                  </div>

                  <Table responsive hover className="align-middle mb-0">
                    <thead>
                      <tr className="text-secondary small">
                        <th>EVENT</th>
                        <th>DATE</th>
                        <th>STATUS</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr>
                        <td>
                          <div className="fw-semibold">Event Title</div>
                          <small className="text-secondary">
                            Event Category
                          </small>
                        </td>

                        <td className="text-secondary">Event Date</td>

                        <td>
                          <Badge
                            bg="light"
                            text="dark"
                            className="rounded-pill px-3 py-2"
                          >
                            Status
                          </Badge>
                        </td>

                        <td>
                          <div className="d-flex gap-3">
                            <FaEdit style={{ color: "#6D28D9" }} />
                            <FaTrashAlt style={{ color: "#DC5555" }} />
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            </Col>

            {/* SIDE OVERVIEW */}
            <Col xl={4}>
              <Card className="border-0 shadow-sm rounded-4 mb-4">
                <Card.Body className="p-4">
                  <div className="d-flex align-items-center gap-2 mb-4">
                    <FaChartLine style={{ color: "#6D28D9" }} />
                    <h5 className="fw-bold mb-0">
                      Registration Overview
                    </h5>
                  </div>

                  <div className="text-center py-4">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                      style={{
                        width: 110,
                        height: 110,
                        border: "10px solid #F0E9FF",
                        background: "#FFFFFF",
                      }}
                    >
                      <FaUsers size={35} style={{ color: "#6D28D9" }} />
                    </div>

                    <h3 className="fw-bold mb-1">—</h3>
                    <p className="text-secondary small mb-0">
                      Total Registrations
                    </p>
                  </div>

                  <hr />

                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-secondary small">Approved</span>
                    <span className="fw-semibold small">—</span>
                  </div>

                  <div className="d-flex justify-content-between">
                    <span className="text-secondary small">Pending</span>
                    <span className="fw-semibold small">—</span>
                  </div>
                </Card.Body>
              </Card>

              {/* QUICK ACCESS */}
              <Card className="border-0 shadow-sm rounded-4">
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-3">Quick Access</h5>

                  <Button
                    as={Link}
                    to="/admin/manageevents"
                    variant="light"
                    className="w-100 text-start rounded-3 p-3 mb-2"
                  >
                    <FaCalendarAlt className="me-2" />
                    Manage Events
                    <FaArrowRight className="float-end mt-1" />
                  </Button>

                  <Button
                    as={Link}
                    to="/admin/manage-registrations"
                    variant="light"
                    className="w-100 text-start rounded-3 p-3"
                  >
                    <FaUsers className="me-2" />
                    Manage Registrations
                    <FaArrowRight className="float-end mt-1" />
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
}

export default Dashboard;
