import api from './api'

export const eventService = {
  getEvents: async () => {
    const response = await api.get('/events')
    return response.data
  },

  createEvent: async (title, description, location, eventDateTime, maxSeats, allowedDepartment) => {
    const response = await api.post('/admin/events', {
      title,
      description,
      location,
      eventDateTime,
      maxSeats,
      allowedDepartment,
    })
    return response.data
  },

  updateEvent: async (id, title, description, location, eventDateTime, maxSeats, allowedDepartment) => {
    const response = await api.put(`/admin/events/${id}`, {
      title,
      description,
      location,
      eventDateTime,
      maxSeats,
      allowedDepartment,
    })
    return response.data
  },

  activateEvent: async (id) => {
    const response = await api.patch(`/admin/events/${id}/activate`)
    return response.data
  },

  deactivateEvent: async (id) => {
    const response = await api.patch(`/admin/events/${id}/deactivate`)
    return response.data
  },

  getEventBookings: async (id) => {
    const response = await api.get(`/admin/events/${id}/bookings`)
    return response.data
  },
}

export default eventService
