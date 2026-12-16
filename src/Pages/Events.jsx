
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import {
    FaSearch,
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaArrowRight,
    FaLaptopCode,
    FaMusic,
    FaFutbol,
    FaChalkboardTeacher,
    FaUsers
} from 'react-icons/fa'
import Footer from '../Components/Footer'

function Events() {

    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('All')

    const categories = [
        'All',
        'Technical',
        'Cultural',
        'Sports',
        'Workshop',
        'Seminar'
    ]

    const events = [
        {
            id: 1,
            title: 'Tech Innovation Summit 2026',
            category: 'Technical',
            date: 'December 20, 2026',
            venue: 'Main Auditorium',
            image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
            description: 'Explore emerging technologies and innovative ideas.',
            icon: <FaLaptopCode />
        },
        {
            id: 2,
            title: 'Campus Cultural Fiesta',
            category: 'Cultural',
            date: 'December 22, 2026',
            venue: 'College Ground',
            image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800',
            description: 'Celebrate creativity, music and campus talent.',
            icon: <FaMusic />
        },
        {
            id: 3,
            title: 'Intercollege Sports Meet',
            category: 'Sports',
            date: 'December 25, 2026',
            venue: 'Sports Complex',
            image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800',
            description: 'Experience teamwork and competitive spirit.',
            icon: <FaFutbol />
        },
        {
            id: 4,
            title: 'Web Development Workshop',
            category: 'Workshop',
            date: 'December 27, 2026',
            venue: 'Computer Lab',
            image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
            description: 'Learn modern web development technologies.',
            icon: <FaChalkboardTeacher />
        },
        {
            id: 5,
            title: 'Career Guidance Seminar',
            category: 'Seminar',
            date: 'December 29, 2026',
            venue: 'Seminar Hall',
            image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800',
            description: 'Get insights into career opportunities and industry trends.',
            icon: <FaUsers />
        },
        {
            id: 6,
            title: 'AI and Future Technologies',
            category: 'Technical',
            date: 'January 05, 2027',
            venue: 'Innovation Centre',
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
            description: 'Discover artificial intelligence and future innovations.',
            icon: <FaLaptopCode />
        }
    ]

    const filteredEvents = events.filter((event) => {
        const matchesCategory = category === 'All' || event.category === category

        const matchesSearch =
            event.title.toLowerCase().includes(search.toLowerCase()) ||
            event.category.toLowerCase().includes(search.toLowerCase())

        return matchesCategory && matchesSearch
    })

    return (
        <>
            <Header />

            <div
                className="py-5"
                style={{
                    backgroundColor: 'var(--background)',
                    minHeight: '100vh'
                }}
            >
                <div className="container">

                    {/* Page Heading */}
                    <div className="text-center mb-5">
                        <span
                            className="badge rounded-pill px-3 py-2 mb-3"
                            style={{
                                backgroundColor: 'var(--light-purple)',
                                color: 'var(--primary)'
                            }}
                        >
                            CAMPUS EVENTS
                        </span>

                        <h1 className="fw-bold display-5 mb-3">
                            Discover Amazing <span style={{ color: 'var(--primary)' }}>Events</span>
                        </h1>

                        <p
                            className="mx-auto"
                            style={{
                                color: 'var(--secondary-text)',
                                maxWidth: '600px'
                            }}
                        >
                            Explore exciting campus events, connect with your community
                            and create unforgettable memories.
                        </p>
                    </div>

                    {/* Search */}
                    <div className="row justify-content-center mb-4">
                        <div className="col-lg-7">
                            <div
                                className="input-group p-2 rounded-pill shadow-sm"
                                style={{
                                    backgroundColor: 'var(--white)',
                                    border: '1px solid var(--border)'
                                }}
                            >
                                <span className="input-group-text bg-transparent border-0 ps-3">
                                    <FaSearch style={{ color: 'var(--primary)' }} />
                                </span>

                                <input
                                    type="text"
                                    className="form-control border-0 shadow-none bg-transparent"
                                    placeholder="Search events..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />

                                <button
                                    className="btn text-white rounded-pill px-4"
                                    style={{ backgroundColor: 'var(--primary)' }}
                                >
                                    Search
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Category Filters */}
                    <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
                        {categories.map((item) => (
                            <button
                                key={item}
                                onClick={() => setCategory(item)}
                                className="btn rounded-pill px-4 py-2 fw-semibold"
                                style={{
                                    backgroundColor:
                                        category === item
                                            ? 'var(--primary)'
                                            : 'var(--white)',
                                    color:
                                        category === item
                                            ? '#FFFFFF'
                                            : 'var(--dark-text)',
                                    border: '1px solid var(--border)'
                                }}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    {/* Events Count */}
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="fw-bold mb-0">Upcoming Events</h4>
                        <span style={{ color: 'var(--secondary-text)' }}>
                            {filteredEvents.length} Events Found
                        </span>
                    </div>

                    {/* Event Cards */}
                    <div className="row g-4">

                        {filteredEvents.length > 0 ? (
                            filteredEvents.map((event) => (
                                <div className="col-md-6 col-lg-4" key={event.id}>

                                    <div
                                        className="card h-100 border-0 shadow-sm overflow-hidden"
                                        style={{
                                            backgroundColor: 'var(--white)',
                                            borderRadius: '16px'
                                        }}
                                    >

                                        {/* Event Image */}
                                        <div className="position-relative">
                                            <img
                                                src={event.image}
                                                alt={event.title}
                                                className="card-img-top"
                                                style={{
                                                    height: '210px',
                                                    objectFit: 'cover'
                                                }}
                                            />

                                            <span
                                                className="badge position-absolute top-0 start-0 m-3 px-3 py-2"
                                                style={{
                                                    backgroundColor: 'var(--primary)',
                                                    color: '#FFFFFF'
                                                }}
                                            >
                                                {event.category}
                                            </span>
                                        </div>

                                        {/* Card Content */}
                                        <div className="card-body p-4">

                                            <h5 className="fw-bold mb-3">
                                                {event.title}
                                            </h5>

                                            <p
                                                className="small mb-3"
                                                style={{ color: 'var(--secondary-text)' }}
                                            >
                                                {event.description}
                                            </p>

                                            <div
                                                className="small mb-2 d-flex align-items-center gap-2"
                                                style={{ color: 'var(--secondary-text)' }}
                                            >
                                                <FaCalendarAlt style={{ color: 'var(--primary)' }} />
                                                {event.date}
                                            </div>

                                            <div
                                                className="small mb-4 d-flex align-items-center gap-2"
                                                style={{ color: 'var(--secondary-text)' }}
                                            >
                                                <FaMapMarkerAlt style={{ color: 'var(--primary)' }} />
                                                {event.venue}
                                            </div>

                                            <Link
                                                to={`/events/:{event.id}`}
                                                className="btn w-100 rounded-pill fw-semibold text-white"
                                                style={{ backgroundColor: 'var(--primary)' }}
                                            >
                                                View Details <FaArrowRight className="ms-2" />
                                            </Link>

                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-12 text-center py-5">
                                <FaSearch size={35} style={{ color: 'var(--secondary-text)' }} />
                                <h5 className="mt-3 fw-bold">No Events Found</h5>
                                <p style={{ color: 'var(--secondary-text)' }}>
                                    Try searching with another keyword or category.
                                </p>
                            </div>
                        )}

                    </div>

                </div>
            </div>
            <Footer/>
        </>
    )
}

export default Events
