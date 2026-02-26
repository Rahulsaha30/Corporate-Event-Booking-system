import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'

// Pages
import Login from './pages/Login'
import ChangePassword from './pages/ChangePassword'
import EventsList from './pages/EventsList'
import MyBookings from './pages/MyBookings'
import AdminEventsList from './pages/AdminEventsList'
import EventForm from './pages/EventForm'
import EventBookings from './pages/EventBookings'

import './App.css'

// Role constants
const Role = {
  ADMIN: 1,
  EMPLOYEE: 2,
}

const AppRoutes = () => {
  const { user, isAuthenticated, loading } = useAuth()

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  // Redirect to change-password if user is on first login
  if (isAuthenticated && user?.isFirstLogin && window.location.pathname !== '/change-password') {
    return <Navigate to="/change-password" replace />
  }

  return (
    <>
      {isAuthenticated && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/change-password"
          element={
            <ProtectedRoute>
              <ChangePassword />
            </ProtectedRoute>
          }
        />

        {/* Employee Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute requiredRole={Role.EMPLOYEE}>
              <EventsList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute requiredRole={Role.EMPLOYEE}>
              <MyBookings />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/events"
          element={
            <ProtectedRoute requiredRole={Role.ADMIN}>
              <AdminEventsList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/event-create"
          element={
            <ProtectedRoute requiredRole={Role.ADMIN}>
              <EventForm isEdit={false} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/events/:id/edit"
          element={
            <ProtectedRoute requiredRole={Role.ADMIN}>
              <EventForm isEdit={true} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/events/:id/bookings"
          element={
            <ProtectedRoute requiredRole={Role.ADMIN}>
              <EventBookings />
            </ProtectedRoute>
          }
        />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
