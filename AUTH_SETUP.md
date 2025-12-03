# Supabase Authentication Setup Guide

Quick setup guide for Supabase authentication in the application.

## Prerequisites

1. A Supabase project (create at https://app.supabase.com)
2. Node.js and npm installed
3. Frontend and backend projects set up

## Step 1: Create Supabase Project

1. Go to https://app.supabase.com
2. Create a new project
3. Wait for project to be ready (2-3 minutes)

## Step 2: Get Supabase Credentials

1. In Supabase Dashboard, go to **Settings** → **API**
2. Copy the following:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon/public key** (starts with `eyJ...`)

## Step 3: Configure Frontend

1. Navigate to frontend directory:
   ```bash
   cd /Users/bozoegg/Desktop/kawaii-meme-maker-2000
   ```

2. Create `.env.local` file (if it doesn't exist):
   ```bash
   cp env.example .env.local
   ```

3. Add Supabase credentials to `.env.local`:
   ```bash
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

4. Install dependencies (if not already done):
   ```bash
   npm install
   ```

## Step 4: Configure Backend

1. Navigate to backend directory:
   ```bash
   cd /Users/bozoegg/Desktop/meowacc
   ```

2. Ensure `.env` file has Supabase credentials:
   ```bash
   SUPABASE_URL=https://your-project-ref.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
   ```

   **Note**: Use the **service_role** key (not anon key) for the backend. This is found in the same API settings page.

## Step 5: Configure Supabase Auth Settings

1. In Supabase Dashboard, go to **Authentication** → **Settings**

2. Configure the following:

   **Site URL**: Your frontend URL
   - Local: `http://localhost:3000`
   - Production: `https://yourdomain.com`

   **Redirect URLs**: Add your callback URLs
   - Local: `http://localhost:3000/auth/callback`
   - Production: `https://yourdomain.com/auth/callback`

3. **Email Auth** should be enabled by default

4. **Email Templates**: Customize if desired (optional)

## Step 6: Test Authentication

1. Start the frontend:
   ```bash
   cd /Users/bozoegg/Desktop/kawaii-meme-maker-2000
   npm run dev
   ```

2. Open the app in browser

3. Click "Sign In" button (top right)

4. Try creating an account:
   - Click "Sign up" in the modal
   - Enter email and password
   - Check your email for confirmation link
   - Click the link to confirm
   - Sign in with your credentials

## Step 7: Verify Backend Integration

1. Start the backend:
   ```bash
   cd /Users/bozoegg/Desktop/meowacc
   npm run dev
   ```

2. Test authenticated endpoint:
   ```bash
   # Get token from browser localStorage after signing in
   # Key: supabase.auth.token
   
   curl -H "Authorization: Bearer YOUR_TOKEN" \
        http://localhost:8080/v1/protected-endpoint
   ```

## Troubleshooting

### "Missing Supabase environment variables"
- Ensure `.env.local` has `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Restart dev server after adding env vars

### "Invalid or expired token"
- Sign out and sign in again
- Check token refresh is working (should be automatic)

### "Email not confirmed"
- Check spam folder
- Resend confirmation from Supabase Dashboard → Authentication → Users

### CORS errors
- Add frontend URL to backend `ALLOWED_ORIGINS` env var
- Format: `http://localhost:3000,https://yourdomain.com`

### Backend auth not working
- Verify `SUPABASE_SERVICE_ROLE_KEY` is set (not anon key)
- Check backend logs for auth errors
- Ensure Supabase service is healthy

## Next Steps

- Review `SUPABASE_AUTH_IMPLEMENTATION.md` for detailed documentation
- Customize auth UI components in `components/auth/`
- Add protected routes using `ProtectedRoute` component
- Configure additional auth providers (OAuth) if needed

## Security Checklist

- ✅ Using PKCE flow (configured in `lib/supabase.ts`)
- ✅ Tokens stored securely in localStorage
- ✅ Automatic token refresh enabled
- ✅ Backend verifies tokens on every request
- ✅ Service role key only in backend (never in frontend)
- ✅ CORS properly configured
- ✅ Rate limiting enabled on backend

