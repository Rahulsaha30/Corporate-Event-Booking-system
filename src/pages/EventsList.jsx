import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import eventService from '../services/eventService'
import bookingService from '../services/bookingService'
import { formatDate, getErrorMessage, calculateSeatsAvailable } from '../utils/helpers'
import { getDepartmentName, getBookingStatusColor } from '../utils/constants'
import './Events.css'

const EventsList = () => {
  const [events, setEvents] = useState([])
  const [myBookings, setMyBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [bookingLoading, setBookingLoading] = useState({})

  const { user } = useAuth()
  const isAdmin = user?.role === 1

  useEffect(() => {
    loadEvents()
    if (!isAdmin) {
      loadMyBookings()
    }
  }, [isAdmin])

  const loadEvents = async () => {
    try {
      const data = await eventService.getEvents()
      setEvents(data)
      setError('')
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const loadMyBookings = async () => {
    try {
      const data = await bookingService.getMyBookings()
      setMyBookings(data)
    } catch (err) {
      console.error('Failed to load bookings:', err)
    }
  }

  const handleBookEvent = async (eventId) => {
    setBookingLoading((prev) => ({ ...prev, [eventId]: true }))
    try {
      await bookingService.bookEvent(eventId)
      setSuccessMessage('Event booked successfully!')
      setTimeout(() => setSuccessMessage(''), 3000)
      loadMyBookings()
      loadEvents()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setBookingLoading((prev) => ({ ...prev, [eventId]: false }))
    }
  }

  const handleCancelBooking = async (eventId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return
    }

    setBookingLoading((prev) => ({ ...prev, [eventId]: true }))
    try {
      await bookingService.cancelBooking(eventId)
      setSuccessMessage('Booking cancelled successfully!')
      setTimeout(() => setSuccessMessage(''), 3000)
      loadMyBookings()
      loadEvents()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setBookingLoading((prev) => ({ ...prev, [eventId]: false }))
    }
  }

  const isUserBooked = (eventId) => {
    return myBookings.some((b) => b.eventId === eventId)
  }

  const getUserBooking = (eventId) => {
    return myBookings.find((b) => b.eventId === eventId)
  }

  const canUserBook = (event) => {
    if (!event.isActive) return false
    if (isUserBooked(event.id)) return false
    if (user?.department !== event.allowedDepartment) return false
    const seatsAvailable = calculateSeatsAvailable(event.maxSeats, event.confirmedCount)
    return seatsAvailable > 0
  }

  if (loading) {
    return <div className="loading">Loading events...</div>
  }

  return (
    <div className="container mt-4">
      <h1 className="mb-4">📋 Events</h1>

      {error && <div className="alert alert-danger">{error}</div>}
      {successMessage && <div className="alert success">{successMessage}</div>}

      {events.length === 0 ? (
        <div className="empty-state">
          <p>No events available</p>
        </div>
      ) : (
        <div className="events-grid">
          {events.map((event) => {
            const userBooking = getUserBooking(event.id)
            const seatsAvailable = calculateSeatsAvailable(
              event.maxSeats,
              event.confirmedCount
            )
            const canBook = canUserBook(event)

            return (
              <div key={event.id} className="event-card">
                <div className="event-header">
                  <h3>{event.title}</h3>
                  {!event.isActive && <span className="badge badge-inactive">Inactive</span>}
                </div>

                <p className="event-description">{event.description}</p>

                <div className="event-meta">
                  <div className="meta-item">
                    <span className="meta-label">📍 Location:</span>
                    <span className="meta-value">{event.location}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">📅 Date & Time:</span>
                    <span className="meta-value">{formatDate(event.eventDateTime)}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">🏢 Department:</span>
                    <span className="meta-value">{getDepartmentName(event.allowedDepartment)}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">👥 Seats:</span>
                    <span className="meta-value">
                      {event.confirmedCount} / {event.maxSeats} confirmed
                    </span>
                  </div>
                </div>

                <div className="event-footer">
                  {!isAdmin && (
                    <>
                      {userBooking ? (
                        <div className="booking-status">
                          <span
                            className="status-badge"
                            style={{
                              backgroundColor: getBookingStatusColor(userBooking.status),
                              color: 'white',
                            }}
                          >
                            {['Confirmed', 'Cancelled', 'Waitlisted'][userBooking.status - 1]}
                          </span>
                          {userBooking.status !== 2 && (
                            <button
                              onClick={() => handleCancelBooking(event.id)}
                              className="btn btn-danger btn-small"
                              disabled={bookingLoading[event.id]}
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      ) : (
                        <>
                          {seatsAvailable > 0 && (
                            <div className="seats-info">
                              <span className="seats-available">{seatsAvailable} seats left</span>
                            </div>
                          )}
                          {seatsAvailable === 0 && (
                            <div className="seats-info">
                              <span className="seats-waitlist">Join waitlist</span>
                            </div>
                          )}
                          <button
                            onClick={() => handleBookEvent(event.id)}
                            className="btn btn-primary"
                            disabled={!event.isActive || bookingLoading[event.id] || !canBook}
                          >
                            {bookingLoading[event.id] ? 'Booking...' : 'Book Event'}
                          </button>
                        </>
                      )}
                    </>
                  )}
                </div>

                {!isAdmin && user?.department !== event.allowedDepartment && !userBooking && (
                  <div className="alert alert-warning" style={{ marginTop: '12px' }}>
                    Not available for your department ({getDepartmentName(user?.department)})
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default EventsList
