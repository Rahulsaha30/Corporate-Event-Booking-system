import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import eventService from '../services/eventService'
import { formatDateInput, getErrorMessage } from '../utils/helpers'
import { Department } from '../utils/constants'
import './EventForm.css'

const EventForm = ({ isEdit = false }) => {
  const navigate = useNavigate()
  const { id } = useParams()

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    eventDateTime: '',
    maxSeats: '',
    allowedDepartment: '1',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [loadingEvent, setLoadingEvent] = useState(isEdit)

  useEffect(() => {
    if (isEdit && id) {
      loadEvent()
    }
  }, [isEdit, id])

  const loadEvent = async () => {
    try {
      const data = await eventService.getEvents()
      const event = data.find((e) => e.id === parseInt(id))
      if (event) {
        setFormData({
          title: event.title,
          description: event.description,
          location: event.location,
          eventDateTime: formatDateInput(event.eventDateTime),
          maxSeats: event.maxSeats.toString(),
          allowedDepartment: event.allowedDepartment.toString(),
        })
      }
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoadingEvent(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (isEdit) {
        await eventService.updateEvent(
          parseInt(id),
          formData.title,
          formData.description,
          formData.location,
          new Date(formData.eventDateTime).toISOString(),
          parseInt(formData.maxSeats),
          parseInt(formData.allowedDepartment)
        )
      } else {
        await eventService.createEvent(
          formData.title,
          formData.description,
          formData.location,
          new Date(formData.eventDateTime).toISOString(),
          parseInt(formData.maxSeats),
          parseInt(formData.allowedDepartment)
        )
      }
      navigate('/admin/events')
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  if (loadingEvent) {
    return <div className="loading">Loading event...</div>
  }

  return (
    <div className="container mt-4">
      <div className="form-container">
        <h1 className="mb-3">{isEdit ? '✏️ Edit Event' : '➕ Create Event'}</h1>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit} className="event-form">
          <div className="form-group">
            <label htmlFor="title">Event Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              className="form-control"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              className="form-control"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="eventDateTime">Event Date & Time *</label>
            <input
              type="datetime-local"
              id="eventDateTime"
              name="eventDateTime"
              className="form-control"
              value={formData.eventDateTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="maxSeats">Maximum Seats *</label>
            <input
              type="number"
              id="maxSeats"
              name="maxSeats"
              className="form-control"
              value={formData.maxSeats}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="allowedDepartment">Allowed Department *</label>
            <select
              id="allowedDepartment"
              name="allowedDepartment"
              className="form-control"
              value={formData.allowedDepartment}
              onChange={handleChange}
              required
            >
              {Object.entries(Department).map(([key, value]) => (
                <option key={key} value={key}>
                  {value}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary btn-large"
              disabled={loading}
            >
              {loading ? (isEdit ? 'Updating...' : 'Creating...') : isEdit ? 'Update Event' : 'Create Event'}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-large"
              onClick={() => navigate('/admin/events')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EventForm
