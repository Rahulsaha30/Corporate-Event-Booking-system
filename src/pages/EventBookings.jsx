import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import eventService from '../services/eventService'
import { formatDate, getErrorMessage } from '../utils/helpers'
import { getBookingStatusName, getBookingStatusColor } from '../utils/constants'
import './EventBookings.css'

const EventBookings = () => {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadData()
  }, [id])

  const loadData = async () => {
    try {
      const eventsData = await eventService.getEvents()
      const eventData = eventsData.find((e) => e.id === parseInt(id))
      setEvent(eventData)

      const bookingsData = await eventService.getEventBookings(id)
      setBookings(bookingsData)
      setError('')
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading bookings...</div>
  }

  if (!event) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">Event not found</div>
        <Link to="/admin/events" className="btn btn-primary">
          Back to Events
        </Link>
      </div>
    )
  }

  const confirmedBookings = bookings.filter((b) => b.status === 1)
  const waitlistedBookings = bookings.filter((b) => b.status === 3)
  const cancelledBookings = bookings.filter((b) => b.status === 2)

  return (
    <div className="container mt-4">
      <div className="bookings-header">
        <Link to="/admin/events" className="btn btn-secondary">
          ← Back to Events
        </Link>
        <h1>{event.title} - Bookings</h1>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="event-summary">
        <div className="summary-card">
          <h3>Event Details</h3>
          <div className="summary-item">
            <span className="label">Date & Time:</span>
            <span className="value">{formatDate(event.eventDateTime)}</span>
          </div>
          <div className="summary-item">
            <span className="label">Location:</span>
            <span className="value">{event.location}</span>
          </div>
          <div className="summary-item">
            <span className="label">Available Seats:</span>
            <span className="value">
              {event.confirmedCount} / {event.maxSeats}
            </span>
          </div>
        </div>

        <div className="summary-card">
          <h3>Booking Summary</h3>
          <div className="summary-item">
            <span className="label">Confirmed:</span>
            <span className="value confirmed">{confirmedBookings.length}</span>
          </div>
          <div className="summary-item">
            <span className="label">Waitlisted:</span>
            <span className="value waitlisted">{waitlistedBookings.length}</span>
          </div>
          <div className="summary-item">
            <span className="label">Cancelled:</span>
            <span className="value cancelled">{cancelledBookings.length}</span>
          </div>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="empty-state">
          <p>No bookings for this event yet</p>
        </div>
      ) : (
        <div className="bookings-sections">
          {confirmedBookings.length > 0 && (
            <div className="bookings-section">
              <h2 className="section-title">✓ Confirmed Bookings ({confirmedBookings.length})</h2>
              <div className="bookings-table-wrapper">
                <table className="bookings-table">
                  <thead>
                    <tr>
                      <th>Employee Name</th>
                      <th>Email</th>
                      <th>Department</th>
                      <th>Booking Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {confirmedBookings.map((booking, idx) => (
                      <tr key={idx}>
                        <td>{booking.employeeName}</td>
                        <td>{booking.email}</td>
                        <td>{booking.department}</td>
                        <td>{formatDate(booking.bookingDate)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {waitlistedBookings.length > 0 && (
            <div className="bookings-section">
              <h2 className="section-title">⏳ Waitlisted Bookings ({waitlistedBookings.length})</h2>
              <div className="bookings-table-wrapper">
                <table className="bookings-table">
                  <thead>
                    <tr>
                      <th>Employee Name</th>
                      <th>Email</th>
                      <th>Department</th>
                      <th>Booking Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {waitlistedBookings.map((booking, idx) => (
                      <tr key={idx} className="waitlisted-row">
                        <td>{booking.employeeName}</td>
                        <td>{booking.email}</td>
                        <td>{booking.department}</td>
                        <td>{formatDate(booking.bookingDate)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {cancelledBookings.length > 0 && (
            <div className="bookings-section">
              <h2 className="section-title">✗ Cancelled Bookings ({cancelledBookings.length})</h2>
              <div className="bookings-table-wrapper">
                <table className="bookings-table">
                  <thead>
                    <tr>
                      <th>Employee Name</th>
                      <th>Email</th>
                      <th>Department</th>
                      <th>Booking Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cancelledBookings.map((booking, idx) => (
                      <tr key={idx} className="cancelled-row">
                        <td>{booking.employeeName}</td>
                        <td>{booking.email}</td>
                        <td>{booking.department}</td>
                        <td>{formatDate(booking.bookingDate)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default EventBookings
