import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import bookingService from '../services/bookingService'
import { formatDate, getErrorMessage } from '../utils/helpers'
import { getBookingStatusName, getBookingStatusColor } from '../utils/constants'
import './Bookings.css'

const MyBookings = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [cancelingId, setCancelingId] = useState(null)

  useEffect(() => {
    loadBookings()
  }, [])

  const loadBookings = async () => {
    try {
      const data = await bookingService.getMyBookings()
      setBookings(data)
      setError('')
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleCancelBooking = async (eventId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return
    }

    setCancelingId(eventId)
    try {
      await bookingService.cancelBooking(eventId)
      setSuccessMessage('Booking cancelled successfully!')
      setTimeout(() => setSuccessMessage(''), 3000)
      loadBookings()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setCancelingId(null)
    }
  }

  if (loading) {
    return <div className="loading">Loading your bookings...</div>
  }

  return (
    <div className="container mt-4">
      <div className="bookings-header">
        <h1>📅 My Bookings</h1>
        <Link to="/" className="btn btn-primary">
          Browse Events
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {successMessage && <div className="alert success">{successMessage}</div>}

      {bookings.length === 0 ? (
        <div className="empty-state">
          <p>You haven't booked any events yet</p>
          <Link to="/" className="btn btn-primary">
            Browse Events
          </Link>
        </div>
      ) : (
        <div className="bookings-table-wrapper">
          <table className="bookings-table">
            <thead>
              <tr>
                <th>Event Title</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.eventId}>
                  <td className="event-title-cell">{booking.title}</td>
                  <td className="date-cell">{formatDate(booking.eventDateTime)}</td>
                  <td className="status-cell">
                    <span
                      className="status-badge"
                      style={{
                        backgroundColor: getBookingStatusColor(booking.status),
                        color: 'white',
                      }}
                    >
                      {getBookingStatusName(booking.status)}
                    </span>
                  </td>
                  <td className="action-cell">
                    {booking.status !== 2 && (
                      <button
                        onClick={() => handleCancelBooking(booking.eventId)}
                        className="btn btn-danger btn-small"
                        disabled={cancelingId === booking.eventId}
                      >
                        {cancelingId === booking.eventId ? 'Canceling...' : 'Cancel'}
                      </button>
                    )}
                    {booking.status === 2 && <span className="text-muted">Cancelled</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default MyBookings
