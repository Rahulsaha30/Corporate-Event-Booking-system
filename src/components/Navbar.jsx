import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getRoleName } from '../utils/constants'
import './Navbar.css'

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (!isAuthenticated) {
    return null
  }

  const isAdmin = user?.role === 1

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          📅 Event Booking
        </Link>

        <div className="navbar-menu">
          <Link to="/" className="nav-link">
            Events
          </Link>

          {isAdmin && (
            <>
              <Link to="/admin/events" className="nav-link">
                Manage Events
              </Link>
              <Link to="/admin/event-create" className="nav-link">
                Create Event
              </Link>
            </>
          )}

          {!isAdmin && (
            <Link to="/my-bookings" className="nav-link">
              My Bookings
            </Link>
          )}
        </div>

        <div className="navbar-user">
          <span className="user-info">
            {user?.name} ({getRoleName(user?.role)})
          </span>
          <button onClick={handleLogout} className="btn btn-secondary btn-small">
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
