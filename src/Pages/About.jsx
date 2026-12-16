
import React from 'react'
import Header from '../Components/Header'
import {
    FaGraduationCap,
    FaBullseye,
    FaEye,
    FaCalendarCheck,
    FaUsers,
    FaSearch,
    FaBell,
    FaLightbulb,
    FaHandshake,
    FaStar
} from 'react-icons/fa'
import Footer from '../Components/Footer'

function About() {

    const features = [
        {
            icon: <FaSearch />,
            title: 'Discover Events',
            description: 'Explore exciting technical, cultural and sports events happening on campus.'
        },
        {
            icon: <FaCalendarCheck />,
            title: 'Easy Registration',
            description: 'Register for your favourite events through a simple and convenient process.'
        },
        {
            icon: <FaBell />,
            title: 'Stay Updated',
            description: 'Stay informed about upcoming events and important event announcements.'
        },
        {
            icon: <FaUsers />,
            title: 'Campus Community',
            description: 'Connect with students and participate in activities across campus.'
        }
    ]

    const values = [
        {
            icon: <FaLightbulb />,
            title: 'Innovation',
            description: 'Encouraging creativity, new ideas and learning opportunities.'
        },
        {
            icon: <FaHandshake />,
            title: 'Community',
            description: 'Building connections and creating a vibrant campus environment.'
        },
        {
            icon: <FaStar />,
            title: 'Excellence',
            description: 'Making every campus event an engaging and memorable experience.'
        }
    ]

    const stats = [
        { number: '01', label: 'Centralized Event Platform' },
        { number: '24/7', label: 'Event Information Access' },
        { number: '100%', label: 'Easy Event Discovery' },
        { number: 'All-in-One', label: 'Campus Event Management' }
    ]

    return (
        <>
            <Header />

            <div style={{ backgroundColor: 'var(--background)' }}>

                {/* Hero Section */}
                <section
                    className="py-5"
                    style={{
                        background: 'linear-gradient(135deg, var(--light-purple), var(--background))'
                    }}
                >
                    <div className="container py-4 text-center">

                        <span
                            className="badge rounded-pill px-3 py-2 mb-3"
                            style={{
                                backgroundColor: 'var(--white)',
                                color: 'var(--primary)'
                            }}
                        >
                            GET TO KNOW US
                        </span>

                        <h1 className="display-4 fw-bold mb-3">
                            About <span style={{ color: 'var(--primary)' }}>CampusEvents</span>
                        </h1>

                        <p
                            className="mx-auto fs-5"
                            style={{
                                color: 'var(--secondary-text)',
                                maxWidth: '700px'
                            }}
                        >
                            Bringing campus life together through events,
                            experiences and meaningful connections.
                        </p>

                    </div>
                </section>

                {/* Our Story */}
                <section className="py-5">
                    <div className="container py-3">

                        <div className="row align-items-center g-5">

                            <div className="col-lg-6">

                                <span
                                    className="fw-bold small"
                                    style={{ color: 'var(--primary)' }}
                                >
                                    OUR STORY
                                </span>

                                <h2 className="fw-bold display-6 mt-2 mb-4">
                                    Making Campus Life More
                                    <span style={{ color: 'var(--primary)' }}> Connected</span>
                                </h2>

                                <p
                                    className="mb-3"
                                    style={{ color: 'var(--secondary-text)', lineHeight: '1.9' }}
                                >
                                    CampusEvents is a centralized platform designed
                                    to make discovering and participating in college
                                    events easier and more convenient.
                                </p>

                                <p
                                    className="mb-4"
                                    style={{ color: 'var(--secondary-text)', lineHeight: '1.9' }}
                                >
                                    From technical workshops and seminars to cultural
                                    celebrations and sports competitions, the platform
                                    brings campus activities together in one place.
                                </p>

                                <div className="d-flex align-items-center gap-3">
                                    <div
                                        className="rounded-3 p-3"
                                        style={{
                                            backgroundColor: 'var(--light-purple)',
                                            color: 'var(--primary)'
                                        }}
                                    >
                                        <FaGraduationCap size={30} />
                                    </div>

                                    <div>
                                        <h6 className="fw-bold mb-1">One Campus. Many Experiences.</h6>
                                        <small style={{ color: 'var(--secondary-text)' }}>
                                            Discover, participate and connect.
                                        </small>
                                    </div>
                                </div>

                            </div>

                            <div className="col-lg-6">

                                <div
                                    className="rounded-4 p-4 p-md-5 text-center"
                                    style={{
                                        backgroundColor: 'var(--light-purple)',
                                        minHeight: '330px'
                                    }}
                                >
                                    <FaGraduationCap
                                        size={110}
                                        style={{ color: 'var(--primary)' }}
                                    />

                                    <h3 className="fw-bold mt-4">
                                        CampusEvents
                                    </h3>

                                    <p style={{ color: 'var(--secondary-text)' }}>
                                        Your Gateway to Campus Experiences
                                    </p>

                                    <div className="d-flex justify-content-center gap-2 mt-4 flex-wrap">
                                        <span className="badge rounded-pill px-3 py-2 text-bg-light">
                                            Discover
                                        </span>
                                        <span className="badge rounded-pill px-3 py-2 text-bg-light">
                                            Participate
                                        </span>
                                        <span className="badge rounded-pill px-3 py-2 text-bg-light">
                                            Connect
                                        </span>
                                    </div>
                                </div>

                            </div>

                        </div>

                    </div>
                </section>

                {/* Mission and Vision */}
                <section className="py-5">
                    <div className="container">

                        <div className="text-center mb-5">
                            <span
                                className="fw-bold small"
                                style={{ color: 'var(--primary)' }}
                            >
                                OUR PURPOSE
                            </span>

                            <h2 className="fw-bold mt-2">Mission & Vision</h2>
                        </div>

                        <div className="row g-4">

                            <div className="col-md-6">
                                <div
                                    className="card border-0 shadow-sm rounded-4 h-100 p-4"
                                    style={{ backgroundColor: 'var(--white)' }}
                                >
                                    <div
                                        className="rounded-3 p-3 mb-3 d-inline-flex"
                                        style={{
                                            backgroundColor: 'var(--light-purple)',
                                            color: 'var(--primary)',
                                            width: 'fit-content'
                                        }}
                                    >
                                        <FaBullseye size={28} />
                                    </div>

                                    <h4 className="fw-bold">Our Mission</h4>

                                    <p style={{ color: 'var(--secondary-text)', lineHeight: '1.8' }}>
                                        To simplify campus event discovery and
                                        registration by providing a centralized,
                                        accessible and user-friendly platform
                                        for students and administrators.
                                    </p>
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div
                                    className="card border-0 shadow-sm rounded-4 h-100 p-4"
                                    style={{ backgroundColor: 'var(--white)' }}
                                >
                                    <div
                                        className="rounded-3 p-3 mb-3 d-inline-flex"
                                        style={{
                                            backgroundColor: 'var(--light-purple)',
                                            color: 'var(--primary)',
                                            width: 'fit-content'
                                        }}
                                    >
                                        <FaEye size={28} />
                                    </div>

                                    <h4 className="fw-bold">Our Vision</h4>

                                    <p style={{ color: 'var(--secondary-text)', lineHeight: '1.8' }}>
                                        To create a connected campus community
                                        where every student can discover
                                        opportunities, share experiences and
                                        actively participate in college life.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Features */}
                <section
                    className="py-5"
                    style={{ backgroundColor: 'var(--light-purple)' }}
                >
                    <div className="container py-3">

                        <div className="text-center mb-5">
                            <span
                                className="fw-bold small"
                                style={{ color: 'var(--primary)' }}
                            >
                                WHAT WE OFFER
                            </span>

                            <h2 className="fw-bold mt-2">Everything in One Place</h2>

                            <p style={{ color: 'var(--secondary-text)' }}>
                                Making your campus event experience simple and convenient.
                            </p>
                        </div>

                        <div className="row g-4">

                            {features.map((feature, index) => (
                                <div className="col-sm-6 col-lg-3" key={index}>
                                    <div
                                        className="card border-0 rounded-4 shadow-sm h-100 p-4 text-center"
                                        style={{ backgroundColor: 'var(--white)' }}
                                    >
                                        <div
                                            className="mx-auto mb-3 rounded-circle d-flex align-items-center justify-content-center"
                                            style={{
                                                backgroundColor: 'var(--light-purple)',
                                                color: 'var(--primary)',
                                                width: '65px',
                                                height: '65px',
                                                fontSize: '25px'
                                            }}
                                        >
                                            {feature.icon}
                                        </div>

                                        <h5 className="fw-bold">{feature.title}</h5>

                                        <p
                                            className="small mb-0"
                                            style={{
                                                color: 'var(--secondary-text)',
                                                lineHeight: '1.7'
                                            }}
                                        >
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            ))}

                        </div>

                    </div>
                </section>

                {/* Our Values */}
                <section className="py-5">
                    <div className="container py-3">

                        <div className="text-center mb-5">
                            <span
                                className="fw-bold small"
                                style={{ color: 'var(--primary)' }}
                            >
                                WHAT DRIVES US
                            </span>

                            <h2 className="fw-bold mt-2">Our Core Values</h2>
                        </div>

                        <div className="row g-4">

                            {values.map((value, index) => (
                                <div className="col-md-4" key={index}>
                                    <div className="text-center p-4 h-100">

                                        <div
                                            className="mx-auto mb-3 rounded-circle d-flex align-items-center justify-content-center"
                                            style={{
                                                width: '65px',
                                                height: '65px',
                                                backgroundColor: 'var(--light-purple)',
                                                color: 'var(--primary)',
                                                fontSize: '25px'
                                            }}
                                        >
                                            {value.icon}
                                        </div>

                                        <h5 className="fw-bold">{value.title}</h5>

                                        <p style={{ color: 'var(--secondary-text)' }}>
                                            {value.description}
                                        </p>

                                    </div>
                                </div>
                            ))}

                        </div>

                    </div>
                </section>

                {/* Highlights */}
                <section className="py-5">
                    <div className="container">

                        <div
                            className="rounded-4 p-4 p-md-5"
                            style={{
                                backgroundColor: 'var(--navy)',
                                color: '#FFFFFF'
                            }}
                        >

                            <div className="text-center mb-5">
                                <h2 className="fw-bold">CampusEvents at a Glance</h2>

                                <p style={{ color: '#CBD5E1' }}>
                                    Designed to bring every campus experience together.
                                </p>
                            </div>

                            <div className="row g-4 text-center">

                                {stats.map((stat, index) => (
                                    <div className="col-6 col-lg-3" key={index}>

                                        <h3
                                            className="fw-bold mb-2"
                                            style={{ color: 'var(--gold)' }}
                                        >
                                            {stat.number}
                                        </h3>

                                        <p className="small mb-0" style={{ color: '#CBD5E1' }}>
                                            {stat.label}
                                        </p>

                                    </div>
                                ))}

                            </div>

                        </div>

                    </div>
                </section>

                {/* Call to Action */}
                <section className="py-5">
                    <div className="container text-center py-4">

                        <h2 className="fw-bold mb-3">
                            Be Part of Your Campus Story!
                        </h2>

                        <p
                            className="mx-auto mb-4"
                            style={{
                                color: 'var(--secondary-text)',
                                maxWidth: '600px'
                            }}
                        >
                            Explore upcoming events, discover new interests
                            and make the most of your campus experience.
                        </p>

                        <a
                            href="/events"
                            className="btn btn-lg rounded-pill px-5 text-white fw-semibold"
                            style={{ backgroundColor: 'var(--primary)' }}
                        >
                            Explore Events
                        </a>

                    </div>
                </section>

            </div>
            <Footer/>
        </>
    )
}

export default About
