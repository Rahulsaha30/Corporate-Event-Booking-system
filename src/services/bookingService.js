import api from './api'

export const bookingService = {
  bookEvent: async (eventId) => {
    const response = await api.post(`/bookings/${eventId}`)
    return response.data
  },

  cancelBooking: async (eventId) => {
    const response = await api.delete(`/bookings/${eventId}`)
    return response.data
  },

  getMyBookings: async () => {
    const response = await api.get('/bookings/my')
    return response.data
  },
}

export default bookingService
