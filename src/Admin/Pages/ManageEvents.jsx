
import React, { useMemo, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Badge,
  Modal,
  Dropdown,
} from "react-bootstrap";

import {
  FaPlus,
  FaSearch,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaClock,
  FaCheckCircle,
  FaEllipsisV,
  FaEye,
  FaEdit,
  FaTrash,
  FaTimes,
} from "react-icons/fa";

import Sidebar from "../Components/Sidebar";

const ManageEvents = () => {
  const initialEvents = [
    {
      id: 1,
      title: "Tech Fest 2026",
      category: "Technology",
      date: "2026-12-22",
      time: "10:00 AM",
      venue: "Main Auditorium",
      description: "A college technology festival featuring coding competitions, workshops and technical events.",
      registrations: 120,
      capacity: 200,
      status: "Upcoming",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
    },
    {
      id: 2,
      title: "Arts Festival",
      category: "Cultural",
      date: "2026-12-25",
      time: "09:30 AM",
      venue: "College Open Stage",
      description: "A celebration of creativity, music, dance and cultural performances.",
      registrations: 85,
      capacity: 150,
      status: "Upcoming",
      image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800",
    },
    {
      id: 3,
      title: "Annual Sports Meet",
      category: "Sports",
      date: "2026-12-28",
      time: "08:00 AM",
      venue: "College Ground",
      description: "Annual interdepartmental sports competitions and athletic activities.",
      registrations: 95,
      capacity: 120,
      status: "Upcoming",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800",
    },
    {
      id: 4,
      title: "Web Development Workshop",
      category: "Workshop",
      date: "2026-12-05",
      time: "11:00 AM",
      venue: "Computer Lab",
      description: "An interactive workshop introducing modern web development technologies.",
      registrations: 60,
      capacity: 60,
      status: "Completed",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
    },
  ];

  const [events, setEvents] = useState(initialEvents);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [viewEvent, setViewEvent] = useState(null);

  const emptyForm = {
    title: "",
    category: "Technology",
    date: "",
    time: "",
    venue: "",
    description: "",
    registrations: 0,
    capacity: "",
    status: "Upcoming",
    image: "",
  };

  const [formData, setFormData] = useState(emptyForm);

  // Statistics
  const totalEvents = events.length;
  const upcomingEvents = events.filter(
    (event) => event.status === "Upcoming"
  ).length;
  const completedEvents = events.filter(
    (event) => event.status === "Completed"
  ).length;
  const totalRegistrations = events.reduce(
    (total, event) => total + Number(event.registrations || 0),
    0
  );

  // Filter events
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.venue.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || event.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" || event.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [events, search, statusFilter, categoryFilter]);

  // Open create modal
  const handleCreate = () => {
    setSelectedEvent(null);
    setFormData(emptyForm);
    setShowModal(true);
  };

  // Open edit modal
  const handleEdit = (event) => {
    setSelectedEvent(event);
    setFormData({ ...event });
    setShowModal(true);
  };

  // Form input handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save event
  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedEvent) {
      setEvents((prev) =>
        prev.map((event) =>
          event.id === selectedEvent.id
            ? {
                ...formData,
                registrations: Number(formData.registrations),
                capacity: Number(formData.capacity),
              }
            : event
        )
      );
    } else {
      const newEvent = {
        ...formData,
        id: Date.now(),
        registrations: 0,
        capacity: Number(formData.capacity),
      };

      setEvents((prev) => [newEvent, ...prev]);
    }

    setShowModal(false);
    setSelectedEvent(null);
    setFormData(emptyForm);
  };

  // Delete event
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (confirmed) {
      setEvents((prev) => prev.filter((event) => event.id !== id));
    }
  };

  // Status badge
  const getStatusBadge = (status) => {
    const styles = {
      Upcoming: {
        bg: "#EDE9FE",
        color: "#6D28D9",
      },
      Completed: {
        bg: "#DCFCE7",
        color: "#15803D",
      },
      Cancelled: {
        bg: "#FEE2E2",
        color: "#DC2626",
      },
    };

    const style = styles[status] || styles.Upcoming;

    return (
      <Badge
        className="rounded-pill px-3 py-2"
        style={{
          background: style.bg,
          color: style.color,
        }}
      >
        {status}
      </Badge>
    );
  };

  // Summary cards
  const summaryCards = [
    {
      title: "Total Events",
      count: totalEvents,
      icon: <FaCalendarAlt />,
      color: "#6D28D9",
      bg: "#EDE9FE",
    },
    {
      title: "Upcoming Events",
      count: upcomingEvents,
      icon: <FaClock />,
      color: "#D97706",
      bg: "#FEF3C7",
    },
    {
      title: "Completed Events",
      count: completedEvents,
      icon: <FaCheckCircle />,
      color: "#16A34A",
      bg: "#DCFCE7",
    },
    {
      title: "Total Registrations",
      count: totalRegistrations,
      icon: <FaUsers />,
      color: "#2563EB",
      bg: "#DBEAFE",
    },
  ];

  return (
    <div
      className="d-flex"
      style={{
        minHeight: "100vh",
        background: "#F8F7FC",
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-grow-1 p-3 p-md-4" style={{ minWidth: 0 }}>
        <Container fluid>

          {/* Header */}
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div>
              <h3 className="fw-bold mb-1" style={{ color: "#11152E" }}>
                Manage Events
              </h3>

              <p className="text-secondary mb-0">
                Create, organize and manage your college events.
              </p>
            </div>

            <Button
              onClick={handleCreate}
              className="border-0 rounded-3 px-4 py-2 fw-semibold"
              style={{
                background: "#6D28D9",
              }}
            >
              <FaPlus className="me-2" />
              Create New Event
            </Button>
          </div>

          {/* Statistics */}
          <Row className="g-3 mb-4">
            {summaryCards.map((item, index) => (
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
                        className="rounded-3 d-flex justify-content-center align-items-center"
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

          {/* Event List */}
          <Card className="border-0 shadow-sm rounded-4">
            <Card.Body className="p-3 p-md-4">

              <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                <div>
                  <h5 className="fw-bold mb-1" style={{ color: "#11152E" }}>
                    All Events
                  </h5>
                  <p className="text-secondary small mb-0">
                    Manage your published and completed events.
                  </p>
                </div>

                <Badge
                  className="px-3 py-2"
                  style={{
                    background: "#EDE9FE",
                    color: "#6D28D9",
                  }}
                >
                  {filteredEvents.length} Events
                </Badge>
              </div>

              {/* Search and Filters */}
              <Row className="g-3 mb-4">
                <Col xs={12} lg={5}>
                  <div className="position-relative">
                    <FaSearch
                      className="position-absolute text-secondary"
                      style={{
                        top: 14,
                        left: 14,
                      }}
                    />

                    <Form.Control
                      className="ps-5 py-2 rounded-3"
                      placeholder="Search events or venues..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </Col>

                <Col xs={12} sm={6} lg={3}>
                  <Form.Select
                    className="py-2 rounded-3"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                  >
                    <option value="All">All Categories</option>
                    <option value="Technology">Technology</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Sports">Sports</option>
                    <option value="Workshop">Workshop</option>
                  </Form.Select>
                </Col>

                <Col xs={12} sm={6} lg={3}>
                  <Form.Select
                    className="py-2 rounded-3"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="All">All Status</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </Form.Select>
                </Col>

                <Col xs={12} lg={1}>
                  <Button
                    variant="light"
                    className="w-100 py-2 border rounded-3"
                    title="Reset filters"
                    onClick={() => {
                      setSearch("");
                      setStatusFilter("All");
                      setCategoryFilter("All");
                    }}
                  >
                    <FaTimes />
                  </Button>
                </Col>
              </Row>

              {/* Event Cards */}
              <Row className="g-4">
                {filteredEvents.length > 0 ? (
                  filteredEvents.map((event) => (
                    <Col xs={12} md={6} xl={4} key={event.id}>
                      <Card className="border rounded-4 h-100 shadow-sm overflow-hidden">

                        {/* Event Image */}
                        <div className="position-relative">
                          <Card.Img
                            src={event.image || "https://placehold.co/800x450?text=Event"}
                            alt={event.title}
                            style={{
                              height: 190,
                              objectFit: "cover",
                            }}
                          />

                          <div className="position-absolute top-0 start-0 p-3">
                            <Badge
                              className="px-3 py-2"
                              style={{
                                background: "#FFFFFF",
                                color: "#6D28D9",
                              }}
                            >
                              {event.category}
                            </Badge>
                          </div>

                          <div className="position-absolute top-0 end-0 p-3">
                            <Dropdown align="end">
                              <Dropdown.Toggle
                                variant="light"
                                className="border-0 rounded-circle shadow-sm d-flex justify-content-center align-items-center"
                                style={{
                                  width: 36,
                                  height: 36,
                                  color: "#6D28D9",
                                }}
                              >
                                <FaEllipsisV />
                              </Dropdown.Toggle>

                              <Dropdown.Menu className="shadow border-0 rounded-3 p-2">
                                <Dropdown.Item
                                  className="rounded-2 py-2"
                                  onClick={() => setViewEvent(event)}
                                >
                                  <FaEye className="me-2 text-secondary" />
                                  View Details
                                </Dropdown.Item>

                                <Dropdown.Item
                                  className="rounded-2 py-2"
                                  onClick={() => handleEdit(event)}
                                >
                                  <FaEdit className="me-2 text-primary" />
                                  Edit Event
                                </Dropdown.Item>

                                <Dropdown.Divider />

                                <Dropdown.Item
                                  className="rounded-2 py-2 text-danger"
                                  onClick={() => handleDelete(event.id)}
                                >
                                  <FaTrash className="me-2" />
                                  Delete Event
                                </Dropdown.Item>
                              </Dropdown.Menu>
                            </Dropdown>
                          </div>
                        </div>

                        {/* Event Content */}
                        <Card.Body className="p-3 p-lg-4">
                          <div className="d-flex justify-content-between align-items-center gap-2 mb-3">
                            {getStatusBadge(event.status)}

                            <small className="text-secondary">
                              ID: #{event.id}
                            </small>
                          </div>

                          <h5
                            className="fw-bold mb-3"
                            style={{ color: "#11152E" }}
                          >
                            {event.title}
                          </h5>

                          <div className="small text-secondary mb-2">
                            <FaCalendarAlt className="me-2" style={{ color: "#6D28D9" }} />
                            {event.date} · {event.time}
                          </div>

                          <div className="small text-secondary mb-3">
                            <FaMapMarkerAlt className="me-2" style={{ color: "#6D28D9" }} />
                            {event.venue}
                          </div>

                          <div className="d-flex justify-content-between align-items-center border-top pt-3">
                            <div>
                              <div className="fw-bold" style={{ color: "#11152E" }}>
                                {event.registrations}/{event.capacity}
                              </div>
                              <small className="text-secondary">
                                Registrations
                              </small>
                            </div>

                            <div
                              className="text-end"
                              style={{ minWidth: 110 }}
                            >
                              <div className="progress rounded-pill mb-1" style={{ height: 6 }}>
                                <div
                                  className="progress-bar"
                                  style={{
                                    width: `${Math.min(
                                      (event.registrations / Math.max(event.capacity, 1)) * 100,
                                      100
                                    )}%`,
                                    background: "#6D28D9",
                                  }}
                                />
                              </div>

                              <small className="text-secondary">
                                {Math.round(
                                  (event.registrations / Math.max(event.capacity, 1)) * 100
                                )}% filled
                              </small>
                            </div>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))
                ) : (
                  <Col xs={12}>
                    <div className="text-center py-5">
                      <FaCalendarAlt className="fs-1 text-secondary mb-3" />
                      <h6 className="fw-bold">No events found</h6>
                      <p className="text-secondary small mb-0">
                        Try changing your search or filters.
                      </p>
                    </div>
                  </Col>
                )}
              </Row>
            </Card.Body>
          </Card>

          {/* Create / Edit Event Modal */}
          <Modal
            show={showModal}
            onHide={() => setShowModal(false)}
            centered
            size="lg"
          >
            <Form onSubmit={handleSubmit}>
              <Modal.Header closeButton>
                <div>
                  <Modal.Title className="fw-bold">
                    {selectedEvent ? "Edit Event" : "Create New Event"}
                  </Modal.Title>
                  <small className="text-secondary">
                    Enter the event information below.
                  </small>
                </div>
              </Modal.Header>

              <Modal.Body className="p-4">
                <Row className="g-3">
                  <Col xs={12}>
                    <Form.Group>
                      <Form.Label className="fw-semibold">
                        Event Title
                      </Form.Label>
                      <Form.Control
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter event title"
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-semibold">
                        Category
                      </Form.Label>
                      <Form.Select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                      >
                        <option>Technology</option>
                        <option>Cultural</option>
                        <option>Sports</option>
                        <option>Workshop</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-semibold">
                        Status
                      </Form.Label>
                      <Form.Select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                      >
                        <option>Upcoming</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-semibold">
                        Event Date
                      </Form.Label>
                      <Form.Control
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-semibold">
                        Event Time
                      </Form.Label>
                      <Form.Control
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-semibold">
                        Venue
                      </Form.Label>
                      <Form.Control
                        name="venue"
                        value={formData.venue}
                        onChange={handleChange}
                        placeholder="Enter event venue"
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-semibold">
                        Maximum Capacity
                      </Form.Label>
                      <Form.Control
                        type="number"
                        name="capacity"
                        min="1"
                        value={formData.capacity}
                        onChange={handleChange}
                        placeholder="Enter capacity"
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group>
                      <Form.Label className="fw-semibold">
                        Event Image URL
                      </Form.Label>
                      <Form.Control
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        placeholder="Paste image URL"
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group>
                      <Form.Label className="fw-semibold">
                        Description
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe your event..."
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </Modal.Body>

              <Modal.Footer>
                <Button
                  variant="light"
                  className="border"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  className="border-0 px-4"
                  style={{ background: "#6D28D9" }}
                >
                  {selectedEvent ? "Save Changes" : "Create Event"}
                </Button>
              </Modal.Footer>
            </Form>
          </Modal>

          {/* View Event Modal */}
          <Modal
            show={!!viewEvent}
            onHide={() => setViewEvent(null)}
            centered
          >
            {viewEvent && (
              <>
                <Modal.Header closeButton>
                  <Modal.Title className="fw-bold">
                    Event Details
                  </Modal.Title>
                </Modal.Header>

                <Modal.Body className="p-4">
                  <img
                    src={viewEvent.image || "https://placehold.co/800x450?text=Event"}
                    alt={viewEvent.title}
                    className="w-100 rounded-3 mb-3"
                    style={{ height: 200, objectFit: "cover" }}
                  />

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold mb-0">{viewEvent.title}</h5>
                    {getStatusBadge(viewEvent.status)}
                  </div>

                  <p className="text-secondary">
                    {viewEvent.description || "No description provided."}
                  </p>

                  <div className="bg-light rounded-3 p-3">
                    <p className="mb-2 small">
                      <FaCalendarAlt className="me-2 text-primary" />
                      {viewEvent.date} · {viewEvent.time}
                    </p>
                    <p className="mb-2 small">
                      <FaMapMarkerAlt className="me-2 text-primary" />
                      {viewEvent.venue}
                    </p>
                    <p className="mb-0 small">
                      <FaUsers className="me-2 text-primary" />
                      {viewEvent.registrations} / {viewEvent.capacity} registrations
                    </p>
                  </div>
                </Modal.Body>

                <Modal.Footer>
                  <Button
                    variant="light"
                    className="border"
                    onClick={() => setViewEvent(null)}
                  >
                    Close
                  </Button>

                  <Button
                    style={{ background: "#6D28D9", border: "none" }}
                    onClick={() => {
                      setViewEvent(null);
                      handleEdit(viewEvent);
                    }}
                  >
                    <FaEdit className="me-2" />
                    Edit Event
                  </Button>
                </Modal.Footer>
              </>
            )}
          </Modal>

        </Container>
      </div>
    </div>
  );
};

export default ManageEvents;
