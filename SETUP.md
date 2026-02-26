# Frontend Setup Guide

## Quick Start

### 1. Navigate to frontend directory
```bash
cd frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```

The application will start at `http://localhost:5173`

## Configuration

### Backend URL
The frontend is configured to connect to `https://localhost:7001/api` by default. If your backend is running on a different port, update the `BASE_URL` in:

**File:** `src/services/api.js`

```javascript
const BASE_URL = 'https://localhost:7001/api' // Change this if needed
```

## Important Notes

### HTTPS/SSL
- The backend API uses HTTPS. Ensure your backend is properly configured with SSL.
- For local development with self-signed certificates, you may need to accept the certificate warning in your browser.

### CORS
- Ensure the backend has CORS configured to accept requests from `http://localhost:5173`
- Add to your backend CORS configuration if needed

### Backend Must Be Running
- The frontend requires the backend API to be running and accessible
- Make sure the backend is started before using the frontend

## Login Credentials

After the backend is set up, you'll need:
- An **Admin account** to test admin features (Event management)
- An **Employee account** to test employee features (Event browsing and booking)

Create these accounts through the backend's user management system.

## Testing the Application

### Admin Flow
1. Login with admin credentials
2. Go to "Manage Events" to create/edit/activate events
3. Click "View Bookings" on any event to see all bookings
4. You can see Confirmed and Waitlisted bookings

### Employee Flow
1. Login with employee credentials
2. **First Login**: Change your password on the password change screen
3. Browse available events from your department
4. Click "Book Event" to make a booking
5. Go to "My Bookings" to view and manage your bookings
6. Cancel booking if needed

## Features Overview

### 🔐 Authentication
- JWT-based login
- Persistent auth state using localStorage
- Automatic logout on token expiry
- Mandatory password change on first login

### 📅 Event Management (Admin)
- **Create Events**: Set title, description, location, date, capacity, and allowed department
- **Edit Events**: Modify event details
- **Activate/Deactivate**: Control event visibility
- **View Bookings**: See all bookings with detailed breakdown:
  - Confirmed bookings (green)
  - Waitlisted bookings (yellow)
  - Cancelled bookings (red)

### 🎟️ Event Booking (Employee)
- **Browse Events**: See all available events for your department
- **Book Events**: 
  - Books as "Confirmed" if seats available
  - Books as "Waitlisted" if event is full
- **Cancel Booking**: Remove booking if needed
- **My Bookings**: View all your bookings with status

### 🏢 Department Restrictions
Events are restricted to departments (HR, Engineering, Sales, Operations). Employees can only book events for their department.

### 📊 Visual Indicators
- **Event Status**: Active/Inactive badges
- **Booking Status**: Color-coded status (Confirmed: Green, Waitlisted: Yellow, Cancelled: Red)
- **Seat Availability**: Shows available seats or "Join waitlist" message

## Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist` folder ready for deployment.

## Project Structure

- **src/pages/** - Pages (Login, Event pages, Admin pages, etc.)
- **src/components/** - Reusable components (Navbar, ProtectedRoute)
- **src/services/** - API communication layer
- **src/context/** - React Context for auth state management
- **src/utils/** - Helper functions and constants
- **src/App.jsx** - Main routing setup

## Troubleshooting

### Cannot connect to backend
- Check backend is running (usually on port 7001)
- Verify the API URL in `src/services/api.js`
- Check browser console for CORS errors

### Token not persisting
- Enable localStorage in browser
- Check developer tools > Application > Storage > LocalStorage

### Page not loading after login
- Check if your role has access to that page
- Verify JWT token is valid
- Try logging out and back in

### Events not showing
- Backend must return event data
- Check network requests in browser DevTools
- Verify user's department matches event's allowed department

## Development Tips

1. Use browser DevTools Network tab to debug API calls
2. Check localStorage in DevTools > Application tab for stored token
3. Use React DevTools extension to inspect component state
4. Check browser console for JavaScript errors

## Support

Refer to the [README.md](./README.md) for comprehensive documentation.
