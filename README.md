# Event Booking System - Frontend

A React + Vite frontend for the Event Booking System. Built with JavaScript, Axios, and React Router.

## Features

- **Authentication**: JWT-based authentication with persistent state
- **Role-Based Access**: Separate dashboards for Admin and Employee roles
- **Protected Routes**: Role-based routing with automatic redirects
- **First Login**: Mandatory password change on first login
- **Event Management** (Admin):
  - Create events with title, description, location, date, capacity, and department restrictions
  - Edit event details
  - Activate/Deactivate events
  - View all bookings for each event with status breakdown
  
- **Event Booking** (Employee):
  - Browse all available events with real-time seat availability
  - Book events (confirmed or waitlisted based on availability)
  - Cancel bookings
  - View personal bookings with status

- **Department Restrictions**: Events are restricted to specific departments with visual indicators
- **Waitlist Management**: Visual distinction between confirmed and waitlisted bookings
- **Error Handling**: Graceful error messages for all API failures
- **Responsive Design**: Mobile-friendly UI

## Tech Stack

- **React 18**: UI library
- **Vite**: Build tool
- **React Router v6**: Client-side routing
- **Axios**: HTTP client with JWT interceptor
- **CSS3**: Styling with responsive design

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── ProtectedRoute.jsx # Route protection
│   │   └── *.css            # Component styles
│   ├── context/             # React Context for state management
│   │   └── AuthContext.jsx  # Auth state and methods
│   ├── pages/               # Page components
│   │   ├── Login.jsx        # Login page
│   │   ├── ChangePassword.jsx
│   │   ├── EventsList.jsx   # Employee events list
│   │   ├── MyBookings.jsx   # Employee bookings
│   │   ├── AdminEventsList.jsx # Admin events management
│   │   ├── EventForm.jsx    # Create/Edit event
│   │   ├── EventBookings.jsx # View event bookings (Admin)
│   │   └── *.css            # Page styles
│   ├── services/            # API services
│   │   ├── api.js           # Axios instance with JWT interceptor
│   │   ├── authService.js   # Auth API calls
│   │   ├── eventService.js  # Event API calls
│   │   └── bookingService.js # Booking API calls
│   ├── utils/               # Utility functions
│   │   ├── constants.js     # Constants (departments, roles, statuses)
│   │   └── helpers.js       # Helper functions
│   ├── App.jsx              # Root component with routing
│   ├── App.css              # App styles
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore rules
└── README.md                # This file
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment variables:**
   ```bash
   cp .env.example .env.local
   ```

4. **Update `.env.local` if needed:**
   ```
   VITE_API_BASE_URL=https://localhost:7001/api
   ```

## Running the Application

### Development Mode
```bash
npm run dev
```
Opens the application at `http://localhost:5173`

### Production Build
```bash
npm run build
```
Generates optimized production build in the `dist` folder

### Preview Production Build
```bash
npm run preview
```

## API Integration

The frontend communicates with the backend using Axios with JWT authentication. All API calls are intercepted to:
- Add JWT token to request headers
- Handle 401 responses by clearing auth state and redirecting to login

### API Endpoints Used

**Authentication:**
- `POST /auth/login` - Login
- `POST /auth/change-password` - Change password
- `GET /auth/me` - Get current user profile
- `POST /auth/create-employee` - Create new employee (Admin only)

**Events:**
- `GET /events` - List all events
- `POST /admin/events` - Create event (Admin)
- `PUT /admin/events/{id}` - Update event (Admin)
- `PATCH /admin/events/{id}/activate` - Activate event (Admin)
- `PATCH /admin/events/{id}/deactivate` - Deactivate event (Admin)
- `GET /admin/events/{id}/bookings` - Get event bookings (Admin)

**Bookings:**
- `POST /bookings/{eventId}` - Book event
- `DELETE /bookings/{eventId}` - Cancel booking
- `GET /bookings/my` - Get user's bookings

## Authentication Flow

1. **Login**: User logs in with email and password
2. **Token Storage**: JWT token and user info stored in localStorage
3. **First Login**: If `isFirstLogin` is true, redirect to change-password
4. **Protected Routes**: Routes check for valid token and role
5. **JWT Interceptor**: Automatically adds token to all requests
6. **Token Expiry**: 401 responses clear auth state and redirect to login

## User Roles

### Admin (Role ID: 1)
- Create, edit, and manage events
- Activate/deactivate events
- View all bookings for each event
- See confirmed, waitlisted, and cancelled bookings

### Employee (Role ID: 2)
- Browse and search events
- Book available events
- Join waitlist when seats are full
- Cancel bookings
- View personal booking history

## Department Restrictions

Events can be restricted to specific departments:
- 1: HR
- 2: Engineering
- 3: Sales
- 4: Operations

Employees can only book events for their department.

## Booking Status

- **Confirmed (1)**: Booking confirmed, seat reserved
- **Cancelled (2)**: Booking cancelled by employee
- **Waitlisted (3)**: Waitlist entry if event is full

## Error Handling

- API errors display user-friendly messages
- Form validation prevents invalid submissions
- Network errors prompt retry options
- Unauthorized access redirects to login

## Styling

The application uses custom CSS with:
- Responsive grid layouts
- Mobile-first approach
- Utility classes for spacing and alignment
- Consistent color scheme and typography
- Hover states and transitions for better UX

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### CORS Issues
Ensure the backend server is running and CORS is properly configured.

### Token Not Persisting
Check browser's localStorage is enabled and not cleared by browser settings.

### API Base URL
Update `vite.config.js` or use environment variables to point to correct backend URL.

## Development Guidelines

- Keep components small and focused
- Use React Context for global state
- Services layer handles all API communication
- Utility functions for common operations
- Consistent naming conventions

## License

Internal use only.
