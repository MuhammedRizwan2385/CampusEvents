import React from "react";
import { Container, Row, Col, Button, Card, Badge } from "react-bootstrap";

import {
  FaGraduationCap,
  FaArrowRight,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaBolt,
  FaLayerGroup,
  FaBell,
  FaCode,
  FaMusic,
  FaPalette,
  FaTrophy,
} from "react-icons/fa";

import Header from "../Components/Header";
import Footer from "../Components/Footer";

const events = [
  {
    id: 1,
    title: "Tech Fest 2026",
    category: "Technology",
    date: "25 Feb 2026",
    venue: "College Auditorium",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
    color: "#6D28D9",
    icon: <FaCode />,
  },
  {
    id: 2,
    title: "Cultural Fiesta",
    category: "Cultural",
    date: "28 Feb 2026",
    venue: "Open Air Theatre",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800",
    color: "#DB2777",
    icon: <FaMusic />,
  },
  {
    id: 3,
    title: "AI Workshop",
    category: "Workshop",
    date: "05 Mar 2026",
    venue: "CS Lab",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800",
    color: "#0891B2",
    icon: <FaPalette />,
  },
  {
    id: 4,
    title: "Sports Meet",
    category: "Sports",
    date: "07 Mar 2026",
    venue: "College Ground",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800",
    color: "#16A34A",
    icon: <FaTrophy />,
  },
];

const features = [
  {
    icon: <FaLayerGroup />,
    title: "All Departments",
    text: "Explore events from every department.",
  },
  {
    icon: <FaBolt />,
    title: "Easy Registration",
    text: "Apply directly with a simple form.",
  },
  {
    icon: <FaUsers />,
    title: "Multiple Events",
    text: "Workshops, competitions and festivals.",
  },
  {
    icon: <FaBell />,
    title: "Latest Updates",
    text: "Discover what's happening on campus.",
  },
];

const benefits = [
  {
    icon: <FaUsers />,
    title: "Meet New People",
    text: "Connect with students who share your interests and passions.",
  },
  {
    icon: <FaTrophy />,
    title: "Show Your Talent",
    text: "Discover opportunities to express your skills and creativity.",
  },
  {
    icon: <FaGraduationCap />,
    title: "Grow Beyond Class",
    text: "Learn new things and develop experiences beyond academics.",
  },
];


const promotions = [
  {
    id: 1,
    badge: "CAMPUS HIGHLIGHTS",
    eyebrow: "MAKE IT UNFORGETTABLE",
    title: "Your Next Big",
    highlight: "Moment",
    subtitle: "Starts Here.",
    description:
      "From exciting tech competitions to unforgettable cultural celebrations, discover experiences that make your college journey extraordinary.",
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1100&q=85",
    steps: [
      { id: 1, number: "01", label: "Discover" },
      { id: 2, number: "02", label: "Participate" },
      { id: 3, number: "03", label: "Celebrate" },
    ],
    buttonText: "Explore Events",
    buttonLink: "/events",
  },
];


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
                  href="/events"
                  size="lg"
                  className="border-0 rounded-pill px-4"
                  style={{
                    background: "var(--primary)",
                    color: "#fff",
                  }}
                >
                  Explore Events <FaArrowRight className="ms-2" />
                </Button>

                <Button
                  href="/about"
                  size="lg"
                  className="rounded-pill px-4 home-outline"
                >
                  Discover More
                </Button>
              </div>

              {/* STUDENT PROOF */}

              <div className="d-flex align-items-center gap-3 mt-5">
                <div className="d-flex">
                  {[
                    "photo-1534528741775-53994a69daeb",
                    "photo-1500648767791-00dcc994a43e",
                    "photo-1531123897727-8f129e1688ce",
                  ].map((photo, i) => (
                    <img
                      key={i}
                      src={`https://images.unsplash.com/${photo}?w=80`}
                      alt="Student"
                      className="rounded-circle border border-3"
                      style={{
                        width: 42,
                        height: 42,
                        objectFit: "cover",
                        marginLeft: i ? -12 : 0,
                        borderColor: "var(--background)",
                      }}
                    />
                  ))}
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

                {/* UPCOMING EVENT */}

                <div className="position-absolute bottom-0 start-0 m-3 m-md-4 p-3 rounded-4 shadow home-upcoming">
                  <div className="d-flex align-items-center gap-3">
                    <div className="p-3 rounded-3 home-accent">
                      <FaCalendarAlt size={24} />
                    </div>

                    <div>
                      <small className="home-muted">UPCOMING HIGHLIGHT</small>
                      <h6 className="fw-bold mb-0 home-title">
                        Tech Fest 2026
                      </h6>
                      <small className="home-muted">25 February</small>
                    </div>
                  </div>
                </div>

                {/* FLOATING ICON */}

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
            {features.map((feature, i) => (
              <Col xs={6} lg={3} key={i}>
                <Card className="border-0 rounded-4 h-100 shadow-sm home-card">
                  <Card.Body className="p-3 p-md-4">
                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center mb-3 home-accent"
                      style={{
                        width: 48,
                        height: 48,
                        fontSize: 21,
                      }}
                    >
                      {feature.icon}
                    </div>

                    <h6 className="fw-bold home-title">{feature.title}</h6>

                    <p className="small mb-0 home-muted">{feature.text}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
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
                style={{
                  color: "var(--primary)",
                  letterSpacing: 2,
                }}
              >
                DON'T MISS OUT
              </small>

              <h2 className="fw-bold mt-2 home-title">Happening on Campus</h2>

              <p className="mb-0 home-description">
                Find something exciting to be part of.
              </p>
            </Col>

            <Col xs="auto">
              <Button
                href="/events"
                variant="outline-primary"
                className="rounded-pill"
              >
                All Events <FaArrowRight className="ms-2" />
              </Button>
            </Col>
          </Row>

          <Row className="g-4">
            {events.map((event) => (
              <Col sm={6} lg={3} key={event.id}>
                <Card className="border-0 rounded-4 overflow-hidden shadow-sm h-100 home-card">
                  <div className="position-relative">
                    <Card.Img
                      src={event.image}
                      alt={event.title}
                      className="home-event-image"
                      style={{ height: 190 }}
                    />

                    <Badge
                      className="position-absolute top-0 start-0 m-3 px-3 py-2 rounded-pill"
                      style={{
                        background: event.color,
                        color: "#fff",
                      }}
                    >
                      {event.category}
                    </Badge>
                  </div>

                  <Card.Body className="p-3 p-md-4 d-flex flex-column">
                    <div
                      className="d-flex align-items-center gap-2 mb-2"
                      style={{ color: event.color }}
                    >
                      {event.icon}
                      <small className="fw-semibold">{event.category}</small>
                    </div>

                    <h5 className="fw-bold home-title">{event.title}</h5>

                    <p className="small mb-2 home-muted">
                      <FaCalendarAlt className="me-2" />
                      {event.date}
                    </p>

                    <p className="small mb-3 home-muted">
                      <FaMapMarkerAlt className="me-2" />
                      {event.venue}
                    </p>

                    <Button
                      href={`/events/${event.id}`}
                      variant="outline-primary"
                      className="w-100 rounded-pill mt-auto"
                    >
                      View Event <FaArrowRight className="ms-2" />
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/*- WHY JOIN US */}

      <section className="py-5">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={5}>
              <small
                className="fw-bold"
                style={{
                  color: "var(--primary)",
                  letterSpacing: 2,
                }}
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
                href="/events"
                className="rounded-pill px-4 border-0 mt-3"
                style={{
                  background: "var(--primary)",
                  color: "#fff",
                }}
              >
                Get Started <FaArrowRight className="ms-2" />
              </Button>
            </Col>

            <Col lg={7}>
              <div className="d-flex flex-column gap-3">
                {benefits.map((benefit, index) => (
                  <Card
                    key={index}
                    className="border-0 rounded-4 shadow-sm home-card"
                  >
                    <Card.Body className="p-3 p-md-4">
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0 home-accent"
                          style={{
                            width: 52,
                            height: 52,
                            fontSize: 21,
                          }}
                        >
                          {benefit.icon}
                        </div>

                        <div>
                          <h6 className="fw-bold home-title mb-1">
                            {benefit.title}
                          </h6>

                          <p className="home-muted small mb-0">
                            {benefit.text}
                          </p>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                ))}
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
              {/* LEFT IMAGE */}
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

              {/* RIGHT CONTENT */}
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
                      href="/events"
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
              href="/events"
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
      <Footer/>
    </div>
  );
}

export default Home;
