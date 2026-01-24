# Google Authentication Setup Guide

This guide will help you set up Google OAuth authentication for the Biggiz job board.

## Prerequisites

1. A Google Cloud Platform (GCP) account
2. Access to Google Cloud Console

## Step 1: Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **OAuth client ID**
5. If prompted, configure the OAuth consent screen:
   - Choose **External** (unless you have a Google Workspace)
   - Fill in the required information:
     - App name: Biggiz
     - User support email: your email
     - Developer contact: your email
   - Add scopes: `email` and `profile`
   - Save and continue through the steps
6. Create OAuth 2.0 Client ID:
   - Application type: **Web application**
   - Name: Biggiz Web Client
   - Authorized JavaScript origins:
     - `http://localhost:3000` (for development)
     - `https://yourdomain.com` (for production)
   - Authorized redirect URIs:
     - `http://localhost:5000/api/auth/google/callback` (for development)
     - `https://yourdomain.com/api/auth/google/callback` (for production)
7. Click **Create**
8. Copy the **Client ID** and **Client Secret**

## Step 2: Install Dependencies

In the backend directory, install the required packages:

```bash
cd backend
npm install
```

This will install:
- `passport`
- `passport-google-oauth20`
- `express-session`

## Step 3: Configure Environment Variables

Add the following to your `backend/.env` file:

```env
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:5000
SESSION_SECRET=your_session_secret_here
```

**Important Notes:**
- Replace `your_google_client_id_here` with your actual Google Client ID
- Replace `your_google_client_secret_here` with your actual Google Client Secret
- For production, update the URLs to match your domain
- `SESSION_SECRET` should be a random string (you can use the same as `JWT_SECRET`)

## Step 4: Update User Model

The User model has been updated to support Google authentication:
- `password` is now optional (required only for local auth)
- Added `googleId` field
- Added `authMethod` field to track authentication method

## Step 5: How It Works

1. User clicks "Sign in with Google" button
2. User is redirected to Google's OAuth consent screen
3. After authorization, Google redirects back to `/api/auth/google/callback`
4. Backend creates/updates user account and generates JWT token
5. User is redirected to frontend with token
6. Frontend stores token and redirects to dashboard

## Features

- **Automatic Account Creation**: New users are automatically created when signing in with Google
- **Account Linking**: If a user with the same email exists, the Google account is linked
- **No Password Required**: Google-authenticated users don't need a password
- **JWT Token**: Same authentication system as local auth

## Testing

1. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```

2. Start the frontend:
   ```bash
   cd frontend
   npm start
   ```

3. Navigate to the login or register page
4. Click "Sign in with Google" or "Sign up with Google"
5. Complete the Google OAuth flow
6. You should be redirected to the dashboard

## Troubleshooting

### Error: "redirect_uri_mismatch"
- Make sure the redirect URI in Google Console matches exactly: `http://localhost:5000/api/auth/google/callback`
- Check that `GOOGLE_CALLBACK_URL` in `.env` matches

### Error: "invalid_client"
- Verify `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are correct in `.env`
- Make sure there are no extra spaces or quotes

### User not being created
- Check MongoDB connection
- Check backend console for errors
- Verify Google OAuth scopes include `email` and `profile`

### CORS errors
- Ensure `FRONTEND_URL` in `.env` matches your frontend URL
- Check CORS configuration in `server.js`

## Production Deployment

When deploying to production:

1. Update Google OAuth credentials:
   - Add production domain to Authorized JavaScript origins
   - Add production callback URL to Authorized redirect URIs

2. Update `.env`:
   ```env
   GOOGLE_CALLBACK_URL=https://yourdomain.com/api/auth/google/callback
   FRONTEND_URL=https://yourdomain.com
   BACKEND_URL=https://api.yourdomain.com
   ```

3. Ensure all environment variables are set in your hosting platform

## Security Notes

- Never commit `.env` file to version control
- Use strong, random values for `SESSION_SECRET`
- Keep `GOOGLE_CLIENT_SECRET` secure
- Use HTTPS in production
- Regularly rotate secrets
