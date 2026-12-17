
import React from "react";
import { Container, Row, Col, Button, Card, Badge } from "react-bootstrap";

import {
  FaGraduationCap,
  FaArrowRight,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaBolt,
  FaCode,
  FaMusic,
  FaPalette,
  FaTrophy,
  FaUsers,
} from "react-icons/fa";

import Header from "../Components/Header";
import Footer from "../Components/Footer";

function Home() {
  return (
    <div className="home-page">
      <Header />

      {/* HERO SECTION */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center g-4 py-lg-4">
            <Col lg={6}>
              <Badge pill className="px-3 py-2 mb-4">
                THE CAMPUS EXPERIENCE STARTS HERE
              </Badge>

              <h1
                className="fw-bold mb-4 home-title"
                style={{
                  fontSize: "clamp(2.7rem, 5vw, 4.8rem)",
                  lineHeight: 1.08,
                }}
              >
                Make Your
                <span style={{ color: "var(--primary)" }}> College </span>
                Days Count.
              </h1>

              <p
                className="fs-5 mb-4 home-description"
                style={{ maxWidth: "500px" }}
              >
                Discover exciting events, meet new people, explore your talents
                and create memories that last forever.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="border-0 rounded-pill px-4"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  Explore Events <FaArrowRight className="ms-2" />
                </Button>

                <Button
                  size="lg"
                  className="rounded-pill px-4 home-outline"
                  variant="outline-primary"
                >
                  Discover More
                </Button>
              </div>

              {/* STUDENT PROOF */}
              <div className="d-flex align-items-center gap-3 mt-5">
                <div className="d-flex">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80"
                    alt="Student"
                    className="rounded-circle border border-3"
                    style={{ width: 42, height: 42, objectFit: "cover" }}
                  />

                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80"
                    alt="Student"
                    className="rounded-circle border border-3"
                    style={{
                      width: 42,
                      height: 42,
                      objectFit: "cover",
                      marginLeft: -12,
                    }}
                  />

                  <img
                    src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=80"
                    alt="Student"
                    className="rounded-circle border border-3"
                    style={{
                      width: 42,
                      height: 42,
                      objectFit: "cover",
                      marginLeft: -12,
                    }}
                  />
                </div>

                <div>
                  <h6 className="fw-bold mb-0 home-title">
                    A campus full of possibilities
                  </h6>
                  <small className="home-muted">
                    Discover your next experience
                  </small>
                </div>
              </div>
            </Col>

            {/* HERO IMAGE */}
            <Col lg={6}>
              <div className="position-relative">
                <img
                  src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200"
                  alt="Students at a college event"
                  className="img-fluid rounded-5 shadow w-100 home-hero-image"
                  style={{ height: "450px" }}
                />

                <div className="position-absolute bottom-0 start-0 m-3 m-md-4 p-3 rounded-4 shadow home-upcoming">
                  <div className="d-flex align-items-center gap-3">
                    <div className="p-3 rounded-3 home-accent">
                      <FaCalendarAlt size={24} />
                    </div>

                    <div>
                      <small className="home-muted">
                        UPCOMING HIGHLIGHT
                      </small>
                      <h6 className="fw-bold mb-0 home-title">
                        Campus Event
                      </h6>
                      <small className="home-muted">Event Date</small>
                    </div>
                  </div>
                </div>

                <div
                  className="position-absolute top-0 end-0 m-3 m-md-4 rounded-circle p-3 text-dark shadow"
                  style={{ background: "var(--gold)" }}
                >
                  <FaGraduationCap size={27} />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-4">
        <Container>
          <Row className="g-3">
            <Col xs={6} lg={3}>
              <Card className="border-0 rounded-4 h-100 shadow-sm home-card">
                <Card.Body className="p-3 p-md-4">
                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center mb-3 home-accent"
                    style={{ width: 48, height: 48, fontSize: 21 }}
                  >
                    <FaCalendarAlt />
                  </div>
                  <h6 className="fw-bold home-title">Discover Events</h6>
                  <p className="small mb-0 home-muted">
                    Explore exciting campus events and activities.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={6} lg={3}>
              <Card className="border-0 rounded-4 h-100 shadow-sm home-card">
                <Card.Body className="p-3 p-md-4">
                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center mb-3 home-accent"
                    style={{ width: 48, height: 48, fontSize: 21 }}
                  >
                    <FaUsers />
                  </div>
                  <h6 className="fw-bold home-title">Meet People</h6>
                  <p className="small mb-0 home-muted">
                    Connect with students and build friendships.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={6} lg={3}>
              <Card className="border-0 rounded-4 h-100 shadow-sm home-card">
                <Card.Body className="p-3 p-md-4">
                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center mb-3 home-accent"
                    style={{ width: 48, height: 48, fontSize: 21 }}
                  >
                    <FaTrophy />
                  </div>
                  <h6 className="fw-bold home-title">Show Your Talent</h6>
                  <p className="small mb-0 home-muted">
                    Discover opportunities to showcase your skills.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={6} lg={3}>
              <Card className="border-0 rounded-4 h-100 shadow-sm home-card">
                <Card.Body className="p-3 p-md-4">
                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center mb-3 home-accent"
                    style={{ width: 48, height: 48, fontSize: 21 }}
                  >
                    <FaGraduationCap />
                  </div>
                  <h6 className="fw-bold home-title">Create Memories</h6>
                  <p className="small mb-0 home-muted">
                    Make every college moment unforgettable.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* EVENTS SECTION */}
      <section className="py-5">
        <Container>
          <Row className="align-items-end mb-4 g-3">
            <Col>
              <small
                className="fw-bold"
                style={{ color: "var(--primary)", letterSpacing: 2 }}
              >
                DON'T MISS OUT
              </small>

              <h2 className="fw-bold mt-2 home-title">
                Happening on Campus
              </h2>

              <p className="mb-0 home-description">
                Find something exciting to be part of.
              </p>
            </Col>

            <Col xs="auto">
              <Button variant="outline-primary" className="rounded-pill">
                All Events <FaArrowRight className="ms-2" />
              </Button>
            </Col>
          </Row>

          {/* SINGLE REUSABLE EVENT CARD TEMPLATE */}
          <Row className="g-4">
            <Col sm={6} lg={3}>
              <Card className="border-0 rounded-4 overflow-hidden shadow-sm h-100 home-card">
                <div className="position-relative">
                  <div
                    style={{
                      height: 190,
                      backgroundColor: "var(--light-purple)",
                    }}
                  />

                  <Badge
                    className="position-absolute top-0 start-0 m-3 px-3 py-2 rounded-pill"
                    style={{ background: "var(--primary)" }}
                  >
                    Category
                  </Badge>
                </div>

                <Card.Body className="p-3 p-md-4 d-flex flex-column">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <FaCalendarAlt style={{ color: "var(--primary)" }} />
                    <small className="fw-semibold">Event Category</small>
                  </div>

                  <h5 className="fw-bold home-title">Event Title</h5>

                  <p className="small mb-2 home-muted">
                    <FaCalendarAlt className="me-2" />
                    Event Date
                  </p>

                  <p className="small mb-3 home-muted">
                    <FaMapMarkerAlt className="me-2" />
                    Event Venue
                  </p>

                  <Button
                    variant="outline-primary"
                    className="w-100 rounded-pill mt-auto"
                  >
                    View Event <FaArrowRight className="ms-2" />
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* WHY JOIN US */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={5}>
              <small
                className="fw-bold"
                style={{ color: "var(--primary)", letterSpacing: 2 }}
              >
                MORE THAN JUST EVENTS
              </small>

              <h2
                className="fw-bold mt-2 home-title"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3.3rem)",
                  lineHeight: 1.15,
                }}
              >
                Make College Life Count.
              </h2>

              <p className="home-description mt-3">
                Every event is an opportunity to discover something new, build
                friendships and create experiences beyond your classroom.
              </p>

              <Button
                className="rounded-pill px-4 border-0 mt-3"
                style={{ background: "var(--primary)", color: "#fff" }}
              >
                Get Started <FaArrowRight className="ms-2" />
              </Button>
            </Col>

            <Col lg={7}>
              <div className="d-flex flex-column gap-3">
                <Card className="border-0 rounded-4 shadow-sm home-card">
                  <Card.Body className="p-3 p-md-4">
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0 home-accent"
                        style={{ width: 52, height: 52, fontSize: 21 }}
                      >
                        <FaUsers />
                      </div>

                      <div>
                        <h6 className="fw-bold home-title mb-1">
                          Connect with People
                        </h6>
                        <p className="home-muted small mb-0">
                          Meet new people and build meaningful connections.
                        </p>
                      </div>
                    </div>
                  </Card.Body>
                </Card>

                <Card className="border-0 rounded-4 shadow-sm home-card">
                  <Card.Body className="p-3 p-md-4">
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0 home-accent"
                        style={{ width: 52, height: 52, fontSize: 21 }}
                      >
                        <FaTrophy />
                      </div>

                      <div>
                        <h6 className="fw-bold home-title mb-1">
                          Discover Your Talents
                        </h6>
                        <p className="home-muted small mb-0">
                          Explore your interests and showcase your abilities.
                        </p>
                      </div>
                    </div>
                  </Card.Body>
                </Card>

                <Card className="border-0 rounded-4 shadow-sm home-card">
                  <Card.Body className="p-3 p-md-4">
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0 home-accent"
                        style={{ width: 52, height: 52, fontSize: 21 }}
                      >
                        <FaGraduationCap />
                      </div>

                      <div>
                        <h6 className="fw-bold home-title mb-1">
                          Create Memories
                        </h6>
                        <p className="home-muted small mb-0">
                          Make every college experience memorable.
                        </p>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* PROMOTIONAL SECTION */}
      <section className="py-5">
        <Container>
          <div
            className="rounded-5 overflow-hidden shadow"
            style={{
              background: "var(--white)",
              border: "1px solid var(--border)",
            }}
          >
            <Row className="g-0 align-items-stretch">
              <Col lg={6}>
                <div className="position-relative h-100">
                  <img
                    src="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1100&q=85"
                    alt="Students enjoying a campus festival"
                    className="w-100 h-100"
                    style={{
                      minHeight: "350px",
                      objectFit: "cover",
                    }}
                  />

                  <Badge
                    pill
                    className="position-absolute top-0 start-0 m-4 px-3 py-2"
                    style={{
                      background: "var(--gold)",
                      color: "#11152E",
                    }}
                  >
                    <FaBolt className="me-2" />
                    CAMPUS HIGHLIGHTS
                  </Badge>
                </div>
              </Col>

              <Col lg={6}>
                <div className="p-4 p-md-5 d-flex flex-column justify-content-center h-100">
                  <small
                    className="fw-bold mb-3"
                    style={{
                      color: "var(--primary)",
                      letterSpacing: "2px",
                    }}
                  >
                    MAKE IT UNFORGETTABLE
                  </small>

                  <h2
                    className="fw-bold home-title mb-3"
                    style={{
                      fontSize: "clamp(2rem, 4vw, 3.2rem)",
                      lineHeight: 1.15,
                    }}
                  >
                    Your Next Big
                    <span style={{ color: "var(--primary)" }}> Moment</span>
                    Starts Here.
                  </h2>

                  <p className="home-description mb-4">
                    From exciting tech competitions to unforgettable cultural
                    celebrations, discover experiences that make your college
                    journey extraordinary.
                  </p>

                  <div className="d-flex flex-wrap gap-3 mb-4">
                    <div
                      className="rounded-3 p-3"
                      style={{ background: "var(--light-purple)" }}
                    >
                      <h5
                        className="fw-bold mb-0"
                        style={{ color: "var(--primary)" }}
                      >
                        01
                      </h5>
                      <small className="home-muted">Discover</small>
                    </div>

                    <div
                      className="rounded-3 p-3"
                      style={{ background: "var(--light-purple)" }}
                    >
                      <h5
                        className="fw-bold mb-0"
                        style={{ color: "var(--primary)" }}
                      >
                        02
                      </h5>
                      <small className="home-muted">Participate</small>
                    </div>

                    <div
                      className="rounded-3 p-3"
                      style={{ background: "var(--light-purple)" }}
                    >
                      <h5
                        className="fw-bold mb-0"
                        style={{ color: "var(--primary)" }}
                      >
                        03
                      </h5>
                      <small className="home-muted">Celebrate</small>
                    </div>
                  </div>

                  <div>
                    <Button
                      className="rounded-pill px-4 py-3 border-0"
                      style={{
                        background: "var(--primary)",
                        color: "#fff",
                      }}
                    >
                      Explore Events <FaArrowRight className="ms-2" />
                    </Button>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      {/* FINAL CTA */}
      <section className="py-5">
        <Container>
          <div className="text-center py-4 py-lg-5">
            <div
              className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4 home-accent"
              style={{
                width: 65,
                height: 65,
                fontSize: 27,
              }}
            >
              <FaGraduationCap />
            </div>

            <small
              className="fw-bold"
              style={{
                color: "var(--primary)",
                letterSpacing: 2,
              }}
            >
              YOUR CAMPUS. YOUR STORY.
            </small>

            <h2 className="fw-bold mt-3 mb-3 home-title">
              Make Every Moment Matter.
            </h2>

            <p
              className="mx-auto mb-4 home-description"
              style={{ maxWidth: 550 }}
            >
              Discover events, meet inspiring people and create memories that
              stay with you long after college.
            </p>

            <Button
              size="lg"
              className="rounded-pill px-5 py-3 border-0"
              style={{
                background: "var(--primary)",
                color: "#fff",
              }}
            >
              Explore All Events
              <FaArrowRight className="ms-2" />
            </Button>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
