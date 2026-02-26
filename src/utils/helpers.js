export const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const formatDateInput = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day}T${hours}:${minutes}`
}

export const getErrorMessage = (error) => {
  if (error.response?.data?.message) {
    return error.response.data.message
  }
  if (error.response?.data?.errors) {
    const errors = error.response.data.errors
    return Object.values(errors).flat().join(', ')
  }
  if (error.message) {
    return error.message
  }
  return 'An error occurred'
}

export const calculateSeatsAvailable = (maxSeats, confirmedCount) => {
  return Math.max(0, maxSeats - confirmedCount)
}

export const getEventStatus = (event) => {
  if (!event.isActive) {
    return 'Inactive'
  }
  const seatsAvailable = calculateSeatsAvailable(event.maxSeats, event.confirmedCount)
  if (seatsAvailable > 0) {
    return `${seatsAvailable} seats available`
  }
  return 'Waitlist only'
}
