import React from 'react'
import { Container, Row, Col, Card, Table, Badge, Button, Nav } from "react-bootstrap";
import { FaCalendarAlt, FaUsers, FaBell, FaCheckCircle, FaHourglassHalf, FaBars, FaEdit, FaTrashAlt } from "react-icons/fa";
import Sidebar from '../Components/Sidebar'


function Dashboard() {
  return (
    <>
      <Container
        fluid
        className=""
        style={{
          backgroundColor: "#F4F3FA",
          minHeight: "100vh",
          fontFamily: "Arial, sans-serif"
        }}
      >
        <Row
          className="bg-white rounded-3 shadow-sm overflow-hidden"
          style={{ minHeight: "95vh" }}
        >

          {/* SIDEBAR */}
          <Col md={2} className="p-0">
            {/* Mobile Hamburger Button */}
            <button
              className="btn btn-dark d-md-none m-2"
              onClick={() =>
                document.body.classList.add('CampusEvents-sidebar-open')
              }
            >
              <i className="bi bi-list fs-4"></i>
            </button>

            <Sidebar />
            </Col>

            {/* MAIN CONTENT */}
            <Col md={10} className="p-5">

              {/* HEADER */}
              <Row className="align-items-center mb-4">

                <Col>
                  <h5
                    className="fw-bold mb-1"
                    style={{ color: "#17162F" }}
                  >
                    Hello, CS Admin 👋
                  </h5>

                  <small className="text-secondary">
                    Computer Science Department
                  </small>
                </Col>

                <Col xs="auto">
                  <FaBell
                    size={18}
                    className="me-3"
                    style={{ color: "#29243C" }}
                  />

                  <span
                    className="rounded-circle d-inline-flex align-items-center justify-content-center me-3"
                    style={{
                      backgroundColor: "#7439CF",
                      width: "36px",
                      height: "36px",
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "12px"
                    }}
                  >
                    CS
                  </span>

                  <FaBars size={19} color="#29243C" />
                </Col>

              </Row>

              {/* STATISTICS CARDS */}
              <Row className="g-3 mb-4">

                {/* TOTAL EVENTS */}
                <Col xl={3} sm={6}>
                  <Card className="border-0 shadow-sm h-100 rounded-3">
                    <Card.Body className="d-flex align-items-center gap-3">

                      <div
                        className="p-3 rounded-3"
                        style={{
                          backgroundColor: "#F0E8FF",
                          color: "#7743C6"
                        }}
                      >
                        <FaCalendarAlt size={22} />
                      </div>

                      <div>
                        <h4 className="fw-bold mb-0">8</h4>
                        <small className="text-secondary">
                          Total Events
                        </small>
                      </div>

                    </Card.Body>
                  </Card>
                </Col>

                {/* REGISTRATIONS */}
                <Col xl={3} sm={6}>
                  <Card className="border-0 shadow-sm h-100 rounded-3">
                    <Card.Body className="d-flex align-items-center gap-3">

                      <div
                        className="p-3 rounded-3"
                        style={{
                          backgroundColor: "#DFF8E9",
                          color: "#21965A"
                        }}
                      >
                        <FaUsers size={22} />
                      </div>

                      <div>
                        <h4 className="fw-bold mb-0">342</h4>
                        <small className="text-secondary">
                          Registrations
                        </small>
                      </div>

                    </Card.Body>
                  </Card>
                </Col>

                {/* APPROVED */}
                <Col xl={3} sm={6}>
                  <Card className="border-0 shadow-sm h-100 rounded-3">
                    <Card.Body className="d-flex align-items-center gap-3">

                      <div
                        className="p-3 rounded-3"
                        style={{
                          backgroundColor: "#FFF0D5",
                          color: "#B77A19"
                        }}
                      >
                        <FaCheckCircle size={22} />
                      </div>

                      <div>
                        <h4 className="fw-bold mb-0">286</h4>
                        <small className="text-secondary">
                          Approved
                        </small>
                      </div>

                    </Card.Body>
                  </Card>
                </Col>

                {/* PENDING */}
                <Col xl={3} sm={6}>
                  <Card className="border-0 shadow-sm h-100 rounded-3">
                    <Card.Body className="d-flex align-items-center gap-3">

                      <div
                        className="p-3 rounded-3"
                        style={{
                          backgroundColor: "#FFE4E9",
                          color: "#C94D64"
                        }}
                      >
                        <FaHourglassHalf size={22} />
                      </div>

                      <div>
                        <h4 className="fw-bold mb-0">56</h4>
                        <small className="text-secondary">
                          Pending
                        </small>
                      </div>

                    </Card.Body>
                  </Card>
                </Col>

              </Row>

              {/* RECENT EVENTS */}
              <Row>

                <Col xs={12}>

                  <Card className="border-0 shadow-sm rounded-3">

                    <Card.Body className="p-4">

                      <Row className="align-items-center mb-3">

                        <Col>
                          <h5 className="fw-bold mb-0">
                            Recent Events
                          </h5>
                        </Col>

                        <Col xs="auto">
                          <Button
                            variant="link"
                            className="text-decoration-none fw-bold p-0"
                            style={{
                              color: "#7440C8",
                              fontSize: "13px"
                            }}
                          >
                            View All →
                          </Button>
                        </Col>

                      </Row>

                      <Table responsive hover className="align-middle">

                        <thead>
                          <tr style={{
                            color: "#77768A",
                            fontSize: "13px"
                          }}>
                            <th>#</th>
                            <th>Event Name</th>
                            <th>Date</th>
                            <th>Venue</th>
                            <th>Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>

                        <tbody style={{ fontSize: "13px" }}>

                          <tr>
                            <td>1</td>
                            <td className="fw-semibold">Tech Fest</td>
                            <td>25 Mar 2026</td>
                            <td>Auditorium</td>
                            <td>
                              <Badge
                                className="px-3 py-2"
                                style={{
                                  backgroundColor: "#f4c4c4",
                                  color: "#e8faf0",
                                  fontWidth: '800px'
                                }}
                              >
                                Published
                              </Badge>
                            </td>
                            <td>
                              <FaEdit
                                style={{ color: "#7845CE", cursor: "pointer" }}
                              />
                              <FaTrashAlt
                                className="ms-3"
                                style={{ color: "#D65B68", cursor: "pointer" }}
                              />
                            </td>
                          </tr>

                          <tr>
                            <td>2</td>
                            <td className="fw-semibold">Coding Contest</td>
                            <td>01 Mar 2026</td>
                            <td>Seminar Hall</td>
                            <td>
                              <Badge
                                className="px-3 py-2"
                                style={{
                                  backgroundColor: "#f7dddd",
                                  color: "#e8faf0",
                                  fontWidth: '800px'
                                }}
                              >
                                Published
                              </Badge>
                            </td>
                            <td>
                              <FaEdit style={{ color: "#7845CE", cursor: "pointer" }} />
                              <FaTrashAlt className="ms-3" style={{ color: "#D65B68", cursor: "pointer" }} />
                            </td>
                          </tr>

                          <tr>
                            <td>3</td>
                            <td className="fw-semibold">AI Workshop</td>
                            <td>05 Mar 2026</td>
                            <td>Lab Block</td>
                            <td>
                              <Badge
                                className="px-3 py-2"
                                style={{
                                  backgroundColor: "#e8faf0",
                                  color: "#e8faf0"
                                }}
                              >
                                Draft
                              </Badge>
                            </td>
                            <td>
                              <FaEdit style={{ color: "#7845CE", cursor: "pointer" }} />
                              <FaTrashAlt className="ms-3" style={{ color: "#D65B68", cursor: "pointer" }} />
                            </td>
                          </tr>

                          <tr>
                            <td>4</td>
                            <td className="fw-semibold">Webinar Series</td>
                            <td>12 Mar 2026</td>
                            <td>Online</td>
                            <td>
                              <Badge
                                className="px-3 py-2"
                                style={{
                                  backgroundColor: "#DDF7E8",
                                  color: "#e8faf0"
                                }}
                              >
                                Published
                              </Badge>
                            </td>
                            <td>
                              <FaEdit style={{ color: "#7845CE", cursor: "pointer" }} />
                              <FaTrashAlt className="ms-3" style={{ color: "#D65B68", cursor: "pointer" }} />
                            </td>
                          </tr>

                        </tbody>

                      </Table>

                    </Card.Body>

                  </Card>

                </Col>

              </Row>

            </Col>
          



        </Row>
      </Container>
    </>
  )
}

export default Dashboard