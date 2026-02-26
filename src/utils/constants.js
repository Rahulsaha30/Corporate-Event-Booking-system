export const Department = {
  1: 'HR',
  2: 'Engineering',
  3: 'Sales',
  4: 'Operations',
}

export const getDepartmentName = (deptId) => {
  return Department[deptId] || 'Unknown'
}

export const BookingStatus = {
  1: 'Confirmed',
  2: 'Cancelled',
  3: 'Waitlisted',
}

export const getBookingStatusName = (statusId) => {
  return BookingStatus[statusId] || 'Unknown'
}

export const getBookingStatusColor = (statusId) => {
  switch (statusId) {
    case 1:
      return '#28a745' // Green for Confirmed
    case 2:
      return '#dc3545' // Red for Cancelled
    case 3:
      return '#ffc107' // Yellow for Waitlisted
    default:
      return '#6c757d' // Gray for Unknown
  }
}

export const Role = {
  ADMIN: 1,
  EMPLOYEE: 2,
}

export const getRoleName = (roleId) => {
  return roleId === Role.ADMIN ? 'Admin' : 'Employee'
}
