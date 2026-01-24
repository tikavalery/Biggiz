# Troubleshooting Google Authentication

## Error: "localhost refused to connect" or "ERR_CONNECTION_REFUSED"

This error means the backend server is not running or not accessible.

### Solution Steps:

1. **Make sure the backend server is running:**
   ```bash
   cd backend
   npm install  # Install dependencies if not already done
   npm run dev  # Start the development server
   ```

2. **Verify the backend is running:**
   - You should see: "Server running on port 5000"
   - You should see: "MongoDB Connected"
   - If you see errors, fix them first

3. **Check if dependencies are installed:**
   ```bash
   cd backend
   npm install passport passport-google-oauth20 express-session
   ```

4. **Verify your .env file has the required variables:**
   ```env
   GOOGLE_CLIENT_ID=your_client_id
   GOOGLE_CLIENT_SECRET=your_client_secret
   GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
   FRONTEND_URL=http://localhost:3000
   BACKEND_URL=http://localhost:5000
   ```

5. **Test the backend route directly:**
   - Open your browser and go to: `http://localhost:5000/api/auth/google`
   - You should be redirected to Google's OAuth page
   - If you get an error, check the backend console for details

6. **Check browser console:**
   - Open browser DevTools (F12)
   - Check the Console tab for any JavaScript errors
   - Check the Network tab to see if the request is being made

### Common Issues:

1. **Backend not running:**
   - Solution: Start the backend server with `npm run dev`

2. **Port already in use:**
   - Solution: Change PORT in .env or stop the process using port 5000

3. **Missing environment variables:**
   - Solution: Create/update `.env` file with all required variables

4. **Google OAuth not configured:**
   - Solution: Set up Google OAuth credentials in Google Cloud Console
   - See README_GOOGLE_AUTH.md for detailed instructions

### Testing the Setup:

1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm start`
3. Navigate to: `http://localhost:3000/login`
4. Click "Sign in with Google"
5. Should redirect to Google OAuth page

If it still doesn't work, check the browser console and backend console for error messages.
