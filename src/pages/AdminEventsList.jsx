import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import eventService from '../services/eventService'
import { formatDate, getErrorMessage, calculateSeatsAvailable } from '../utils/helpers'
import { getDepartmentName } from '../utils/constants'
import './AdminEvents.css'

const AdminEventsList = () => {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [actionLoading, setActionLoading] = useState({})

  useEffect(() => {
    loadEvents()
  }, [])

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

  const handleActivate = async (id) => {
    setActionLoading((prev) => ({ ...prev, [id]: true }))
    try {
      await eventService.activateEvent(id)
      setSuccessMessage('Event activated successfully!')
      setTimeout(() => setSuccessMessage(''), 3000)
      loadEvents()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setActionLoading((prev) => ({ ...prev, [id]: false }))
    }
  }

  const handleDeactivate = async (id) => {
    if (!window.confirm('Are you sure you want to deactivate this event?')) {
      return
    }

    setActionLoading((prev) => ({ ...prev, [id]: true }))
    try {
      await eventService.deactivateEvent(id)
      setSuccessMessage('Event deactivated successfully!')
      setTimeout(() => setSuccessMessage(''), 3000)
      loadEvents()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setActionLoading((prev) => ({ ...prev, [id]: false }))
    }
  }

  if (loading) {
    return <div className="loading">Loading events...</div>
  }

  return (
    <div className="container mt-4">
      <div className="admin-header">
        <h1>📋 Manage Events</h1>
        <Link to="/admin/event-create" className="btn btn-primary">
          + Create New Event
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {successMessage && <div className="alert success">{successMessage}</div>}

      {events.length === 0 ? (
        <div className="empty-state">
          <p>No events created yet</p>
          <Link to="/admin/event-create" className="btn btn-primary">
            Create First Event
          </Link>
        </div>
      ) : (
        <div className="admin-events-grid">
          {events.map((event) => {
            const seatsAvailable = calculateSeatsAvailable(
              event.maxSeats,
              event.confirmedCount
            )

            return (
              <div key={event.id} className="admin-event-card">
                <div className="event-status">
                  {event.isActive ? (
                    <span className="badge badge-active">Active</span>
                  ) : (
                    <span className="badge badge-inactive-red">Inactive</span>
                  )}
                </div>

                <h3>{event.title}</h3>

                <p className="event-description">{event.description}</p>

                <div className="event-details">
                  <div className="detail-row">
                    <span className="label">Location:</span>
                    <span className="value">{event.location}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Date & Time:</span>
                    <span className="value">{formatDate(event.eventDateTime)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Department:</span>
                    <span className="value">{getDepartmentName(event.allowedDepartment)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Bookings:</span>
                    <span className="value">
                      {event.confirmedCount} / {event.maxSeats} confirmed,{' '}
                      {seatsAvailable} available
                    </span>
                  </div>
                </div>

                <div className="event-actions">
                  <Link
                    to={`/admin/events/${event.id}/edit`}
                    className="btn btn-primary btn-small"
                  >
                    Edit
                  </Link>

                  <Link
                    to={`/admin/events/${event.id}/bookings`}
                    className="btn btn-secondary btn-small"
                  >
                    View Bookings
                  </Link>

                  {event.isActive ? (
                    <button
                      onClick={() => handleDeactivate(event.id)}
                      className="btn btn-danger btn-small"
                      disabled={actionLoading[event.id]}
                    >
                      {actionLoading[event.id] ? 'Deactivating...' : 'Deactivate'}
                    </button>
                  ) : (
                    <button
                      onClick={() => handleActivate(event.id)}
                      className="btn btn-success btn-small"
                      disabled={actionLoading[event.id]}
                    >
                      {actionLoading[event.id] ? 'Activating...' : 'Activate'}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default AdminEventsList
