# API Base URL Configuration

## Default Configuration

The frontend is configured to use the backend API at:
```
https://localhost:7001/api
```

## Changing the API Base URL

### Option 1: Direct Edit (Recommended for development)

Edit `src/services/api.js`:

```javascript
const BASE_URL = 'https://localhost:7001/api'  // ← Change this line
```

### Option 2: Environment Variables (Recommended for production)

1. Update `vite.config.js` to support environment variables:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  define: {
    __API_BASE_URL__: JSON.stringify(process.env.VITE_API_BASE_URL || 'https://localhost:7001/api')
  }
})
```

2. Create `.env` file (don't commit this):

```
VITE_API_BASE_URL=https://your-backend-url/api
```

3. Update `src/services/api.js`:

```javascript
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:7001/api'
```

## Testing Different API URLs

### Local Development
```
https://localhost:7001/api
```

### Staging
```
https://staging-api.yourdomain.com/api
```

### Production
```
https://api.yourdomain.com/api
```

## HTTPS Certificate Issues

If you get SSL certificate warnings with `https://localhost:7001/api`:

1. **For local development**: The browser will show a warning. Click through to continue (this is normal for self-signed certs).

2. **For production**: Ensure valid SSL certificates are installed.

## CORS Configuration

Make sure your backend has CORS enabled for:
- `http://localhost:5173` (development)
- Your production domain

The backend should include these headers:
```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

## Common Issues and Solutions

### Issue: 404 Not Found
- **Cause**: Wrong API URL or backend not running
- **Solution**: Verify backend is running and URL is correct

### Issue: 500 Internal Server Error
- **Cause**: Backend error processing request
- **Solution**: Check backend logs for details

### Issue: CORS Error
- **Cause**: Backend CORS not configured for your frontend URL
- **Solution**: Configure backend CORS settings

### Issue: 401 Unauthorized
- **Cause**: Invalid or expired JWT token
- **Solution**: Login again (frontend will clear token and redirect)

### Issue: Network Error / Connection Refused
- **Cause**: Backend not running or unreachable
- **Solution**: Start backend server and verify network connectivity
