
import React, { useMemo, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Form,
  Button,
  Badge,
  Modal,
} from "react-bootstrap";
import {
  FaSearch,
  FaUsers,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaEye,
  FaCheck,
  FaTimes,
  FaFilter,
  FaCalendarAlt,
} from "react-icons/fa";
import Sidebar from "../Components/Sidebar";

const ManageRegistrations = () => {
  const [registrations, setRegistrations] = useState([
    {
      id: 1,
      name: "Arjun Thomas",
      studentId: "STU001",
      department: "Computer Science",
      email: "arjun@gmail.com",
      phone: "9876543210",
      event: "Tech Fest 2026",
      date: "2026-12-10",
      status: "Pending",
    },
    {
      id: 2,
      name: "Anjali Menon",
      studentId: "STU002",
      department: "Commerce",
      email: "anjali@gmail.com",
      phone: "9876543211",
      event: "Arts Festival",
      date: "2026-12-11",
      status: "Approved",
    },
    {
      id: 3,
      name: "Rahul Kumar",
      studentId: "STU003",
      department: "Computer Science",
      email: "rahul@gmail.com",
      phone: "9876543212",
      event: "Tech Fest 2026",
      date: "2026-12-12",
      status: "Rejected",
    },
    {
      id: 4,
      name: "Meera Joseph",
      studentId: "STU004",
      department: "Electronics",
      email: "meera@gmail.com",
      phone: "9876543213",
      event: "Sports Meet",
      date: "2026-12-13",
      status: "Pending",
    },
    {
      id: 5,
      name: "Vishnu Raj",
      studentId: "STU005",
      department: "Computer Science",
      email: "vishnu@gmail.com",
      phone: "9876543214",
      event: "Tech Fest 2026",
      date: "2026-12-14",
      status: "Approved",
    },
    {
      id: 6,
      name: "Sneha Paul",
      studentId: "STU006",
      department: "Commerce",
      email: "sneha@gmail.com",
      phone: "9876543215",
      event: "Arts Festival",
      date: "2026-12-15",
      status: "Pending",
    },
  ]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [eventFilter, setEventFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const total = registrations.length;
  const pending = registrations.filter(r => r.status === "Pending").length;
  const approved = registrations.filter(r => r.status === "Approved").length;
  const rejected = registrations.filter(r => r.status === "Rejected").length;

  const filteredRegistrations = useMemo(() => {
    return registrations.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.studentId.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesEvent =
        eventFilter === "All" || item.event === eventFilter;

      return matchesSearch && matchesStatus && matchesEvent;
    });
  }, [registrations, search, statusFilter, eventFilter]);

  const updateStatus = (id, status) => {
    setRegistrations(prev =>
      prev.map(item =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const statusBadge = (status) => {
    const styles = {
      Approved: "success",
      Pending: "warning",
      Rejected: "danger",
    };

    return (
      <Badge bg={styles[status]} className="px-3 py-2 rounded-pill">
        {status}
      </Badge>
    );
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#F8F7FC" }}>
      <Sidebar />

      <div className="flex-grow-1 p-3 p-md-4" style={{ minWidth: 0 }}>
        <Container fluid>

          {/* Header */}
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div>
              <h3 className="fw-bold mb-1" style={{ color: "#11152E" }}>
                Manage Registrations
              </h3>
              <p className="text-secondary mb-0">
                Review and manage student event registrations.
              </p>
            </div>

            <div className="d-flex align-items-center gap-2 bg-white rounded-3 px-3 py-2 shadow-sm">
              <FaCalendarAlt style={{ color: "#6D28D9" }} />
              <span className="small fw-semibold">Registration Management</span>
            </div>
          </div>

          {/* Summary Cards */}
          <Row className="g-3 mb-4">
            {[
              {
                title: "Total Registrations",
                count: total,
                icon: <FaUsers />,
                color: "#6D28D9",
                bg: "#EDE9FE",
              },
              {
                title: "Pending",
                count: pending,
                icon: <FaClock />,
                color: "#D97706",
                bg: "#FEF3C7",
              },
              {
                title: "Approved",
                count: approved,
                icon: <FaCheckCircle />,
                color: "#16A34A",
                bg: "#DCFCE7",
              },
              {
                title: "Rejected",
                count: rejected,
                icon: <FaTimesCircle />,
                color: "#DC2626",
                bg: "#FEE2E2",
              },
            ].map((item, index) => (
              <Col xs={12} sm={6} xl={3} key={index}>
                <Card className="border-0 shadow-sm rounded-4 h-100">
                  <Card.Body className="p-3 p-lg-4">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <p className="text-secondary small mb-2">
                          {item.title}
                        </p>
                        <h3 className="fw-bold mb-0" style={{ color: "#11152E" }}>
                          {item.count}
                        </h3>
                      </div>
                      <div
                        className="rounded-3 d-flex align-items-center justify-content-center"
                        style={{
                          width: 48,
                          height: 48,
                          background: item.bg,
                          color: item.color,
                          fontSize: 20,
                        }}
                      >
                        {item.icon}
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Table Section */}
          <Card className="border-0 shadow-sm rounded-4">
            <Card.Body className="p-3 p-md-4">

              <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                <div>
                  <h5 className="fw-bold mb-1" style={{ color: "#11152E" }}>
                    Student Registrations
                  </h5>
                  <p className="text-secondary small mb-0">
                    View and manage all submitted applications.
                  </p>
                </div>

                <Badge
                  className="px-3 py-2"
                  style={{ background: "#EDE9FE", color: "#6D28D9" }}
                >
                  {filteredRegistrations.length} Records
                </Badge>
              </div>

              {/* Search and Filters */}
              <Row className="g-3 mb-4">
                <Col xs={12} lg={5}>
                  <div className="position-relative">
                    <FaSearch
                      className="position-absolute text-secondary"
                      style={{ top: 14, left: 14 }}
                    />
                    <Form.Control
                      placeholder="Search by student name or ID..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="ps-5 py-2 rounded-3"
                    />
                  </div>
                </Col>

                <Col xs={12} sm={6} lg={3}>
                  <Form.Select
                    className="py-2 rounded-3"
                    value={eventFilter}
                    onChange={(e) => setEventFilter(e.target.value)}
                  >
                    <option value="All">All Events</option>
                    <option value="Tech Fest 2026">Tech Fest 2026</option>
                    <option value="Arts Festival">Arts Festival</option>
                    <option value="Sports Meet">Sports Meet</option>
                  </Form.Select>
                </Col>

                <Col xs={12} sm={6} lg={3}>
                  <Form.Select
                    className="py-2 rounded-3"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="All">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </Form.Select>
                </Col>

                <Col xs={12} lg={1}>
                  <Button
                    variant="light"
                    className="w-100 py-2 border rounded-3"
                    onClick={() => {
                      setSearch("");
                      setEventFilter("All");
                      setStatusFilter("All");
                    }}
                    title="Reset filters"
                  >
                    <FaFilter />
                  </Button>
                </Col>
              </Row>

              {/* Registration Table */}
              <div className="table-responsive">
                <Table hover className="align-middle mb-0">
                  <thead>
                    <tr style={{ background: "#F8F7FC" }}>
                      <th className="text-secondary small py-3">STUDENT</th>
                      <th className="text-secondary small py-3">STUDENT ID</th>
                      <th className="text-secondary small py-3">DEPARTMENT</th>
                      <th className="text-secondary small py-3">EVENT</th>
                      <th className="text-secondary small py-3">DATE</th>
                      <th className="text-secondary small py-3">STATUS</th>
                      <th className="text-secondary small py-3 text-center">ACTIONS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredRegistrations.length > 0 ? (
                      filteredRegistrations.map((item) => (
                        <tr key={item.id}>
                          <td className="py-3">
                            <div className="fw-semibold" style={{ color: "#11152E" }}>
                              {item.name}
                            </div>
                            <small className="text-secondary">{item.email}</small>
                          </td>

                          <td className="small fw-semibold">{item.studentId}</td>
                          <td className="small">{item.department}</td>
                          <td className="small fw-semibold">{item.event}</td>
                          <td className="small text-secondary">{item.date}</td>
                          <td>{statusBadge(item.status)}</td>

                          <td>
                            <div className="d-flex justify-content-center gap-2">
                              <Button
                                size="sm"
                                variant="light"
                                className="border"
                                title="View details"
                                onClick={() => setSelectedStudent(item)}
                              >
                                <FaEye />
                              </Button>

                              {item.status !== "Approved" && (
                                <Button
                                  size="sm"
                                  variant="success"
                                  title="Approve"
                                  onClick={() => updateStatus(item.id, "Approved")}
                                >
                                  <FaCheck />
                                </Button>
                              )}

                              {item.status !== "Rejected" && (
                                <Button
                                  size="sm"
                                  variant="danger"
                                  title="Reject"
                                  onClick={() => updateStatus(item.id, "Rejected")}
                                >
                                  <FaTimes />
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="text-center py-5">
                          <FaUsers className="text-secondary fs-2 mb-3" />
                          <h6 className="fw-semibold">No registrations found</h6>
                          <p className="text-secondary small mb-0">
                            Try changing your search or filters.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>

          {/* Student Details Modal */}
          <Modal
            show={!!selectedStudent}
            onHide={() => setSelectedStudent(null)}
            centered
          >
            <Modal.Header closeButton>
              <Modal.Title className="fw-bold">Student Details</Modal.Title>
            </Modal.Header>

            {selectedStudent && (
              <Modal.Body className="p-4">
                <div className="text-center mb-4">
                  <div
                    className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center fw-bold fs-3"
                    style={{
                      width: 70,
                      height: 70,
                      background: "#EDE9FE",
                      color: "#6D28D9",
                    }}
                  >
                    {selectedStudent.name.charAt(0)}
                  </div>
                  <h5 className="fw-bold mb-1">{selectedStudent.name}</h5>
                  <p className="text-secondary small mb-0">
                    {selectedStudent.studentId}
                  </p>
                </div>

                <div className="bg-light rounded-3 p-3">
                  {[
                    ["Department", selectedStudent.department],
                    ["Email", selectedStudent.email],
                    ["Phone", selectedStudent.phone],
                    ["Event", selectedStudent.event],
                    ["Applied On", selectedStudent.date],
                    ["Status", selectedStudent.status],
                  ].map(([label, value]) => (
                    <div
                      className="d-flex justify-content-between gap-3 py-2 border-bottom"
                      key={label}
                    >
                      <span className="text-secondary small">{label}</span>
                      <span className="small fw-semibold text-end">{value}</span>
                    </div>
                  ))}
                </div>
              </Modal.Body>
            )}
          </Modal>

        </Container>
      </div>
    </div>
  );
};

export default ManageRegistrations;
