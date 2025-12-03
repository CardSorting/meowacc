# Supabase Authentication Implementation

This document describes the comprehensive Supabase authentication implementation for both frontend and backend.

## Overview

The authentication system uses Supabase Auth with email and password, following industry best practices:

- **Frontend**: React components with Auth Context, protected routes, and user management
- **Backend**: Express middleware for token verification and user authentication
- **Security**: PKCE flow, automatic token refresh, secure session management

## Architecture

```
┌─────────────┐
│   Frontend  │
│  (React)    │
└──────┬──────┘
       │
       │ 1. User signs in/up
       ▼
┌─────────────────┐
│  Supabase Auth  │
│  (Email/Password)│
└──────┬──────────┘
       │
       │ 2. Returns JWT token
       ▼
┌─────────────┐
│   Frontend  │
│  Stores token│
└──────┬──────┘
       │
       │ 3. API requests with Bearer token
       ▼
┌─────────────┐
│   Backend   │
│  (Express)  │
└──────┬──────┘
       │
       │ 4. Verifies token
       ▼
┌─────────────────┐
│  Supabase Auth  │
│  (Token Verify) │
└─────────────────┘
```

## Frontend Implementation

### Components

#### 1. **Supabase Client** (`lib/supabase.ts`)
- Configures Supabase client with PKCE flow
- Automatic token refresh
- Session persistence in localStorage

#### 2. **Auth Context** (`contexts/AuthContext.tsx`)
- Centralized authentication state management
- Provides auth methods: `signIn`, `signUp`, `signOut`, `resetPassword`, `updatePassword`
- Automatic session refresh on mount
- Listens for auth state changes

#### 3. **Auth Components**
- **LoginForm**: Email/password login with validation
- **SignupForm**: Account creation with password strength requirements
- **ResetPasswordForm**: Password reset email request
- **UpdatePasswordForm**: Password update after reset link
- **AuthModal**: Unified modal for all auth flows
- **UserMenu**: User dropdown with sign out
- **ProtectedRoute**: Wrapper for protected components

#### 4. **Auth Utilities** (`lib/auth.ts`)
- `getAuthToken()`: Get current session token
- `authenticatedFetch()`: Make authenticated API calls
- `isAuthenticated()`: Check auth status

### Usage

#### Basic Authentication

```tsx
import { useAuth } from './contexts/AuthContext';

function MyComponent() {
  const { user, signIn, signOut, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  
  if (!user) {
    return <button onClick={() => signIn('email@example.com', 'password')}>Sign In</button>;
  }

  return (
    <div>
      <p>Welcome, {user.email}!</p>
      <button onClick={signOut}>Sign Out</button>
    </div>
  );
}
```

#### Protected Routes

```tsx
import { ProtectedRoute } from './components/auth/ProtectedRoute';

function App() {
  return (
    <ProtectedRoute>
      <MyProtectedComponent />
    </ProtectedRoute>
  );
}
```

#### Authenticated API Calls

```tsx
import { authenticatedFetch } from './lib/auth';

const response = await authenticatedFetch('https://api.example.com/data', {
  method: 'GET',
});
```

### Environment Variables

Add to `.env.local`:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Backend Implementation

### Authentication Middleware

#### 1. **Required Authentication** (`authenticateUser`)
- Verifies Bearer token from Authorization header
- Attaches user to request object
- Returns 401 if token is missing or invalid

```typescript
import { authenticateUser } from './services/auth';

app.post('/v1/protected', authenticateUser, (req, res) => {
  // req.user is available here
  res.json({ userId: req.user.id });
});
```

#### 2. **Optional Authentication** (`optionalAuthenticate`)
- Verifies token if provided
- Continues without error if no token
- Useful for endpoints that work with or without auth

```typescript
import { optionalAuthenticate } from './services/auth';

app.get('/v1/public', optionalAuthenticate, (req, res) => {
  if (req.user) {
    // User is authenticated
  } else {
    // Anonymous access
  }
});
```

### User Profile Management

```typescript
import { getUserProfile, updateUserProfile } from './services/auth';

// Get user profile
const profile = await getUserProfile(userId);

// Update user profile
const updated = await updateUserProfile(userId, {
  username: 'newusername',
  displayName: 'New Name',
});
```

## Security Features

### Frontend
- ✅ PKCE flow for enhanced security
- ✅ Automatic token refresh before expiration
- ✅ Secure token storage in localStorage
- ✅ Password visibility toggle
- ✅ Email validation
- ✅ Password strength requirements
- ✅ CSRF protection via Supabase

### Backend
- ✅ Token verification on every request
- ✅ Service role key for admin operations
- ✅ User ID extraction from verified tokens
- ✅ Error handling for expired/invalid tokens
- ✅ CORS configuration
- ✅ Rate limiting

## Authentication Flows

### 1. Sign Up Flow

```
User → SignupForm → Supabase Auth → Email Confirmation → Sign In
```

1. User enters email and password
2. Account created in Supabase
3. Confirmation email sent
4. User clicks link in email
5. Email confirmed, user can sign in

### 2. Sign In Flow

```
User → LoginForm → Supabase Auth → JWT Token → Stored in localStorage
```

1. User enters email and password
2. Supabase verifies credentials
3. JWT token returned
4. Token stored in localStorage
5. User authenticated

### 3. Password Reset Flow

```
User → ResetPasswordForm → Email Sent → Reset Link → UpdatePasswordForm → Password Updated
```

1. User requests password reset
2. Email sent with reset link
3. User clicks link (creates session)
4. User enters new password
5. Password updated

### 4. Protected API Call Flow

```
Frontend → authenticatedFetch → Bearer Token → Backend → authenticateUser → Verified User
```

1. Frontend gets token from session
2. Adds Bearer token to Authorization header
3. Backend extracts and verifies token
4. User attached to request
5. Endpoint processes request

## Error Handling

### Frontend Errors

- **Invalid credentials**: "Invalid email or password"
- **Email not confirmed**: "Please confirm your email"
- **Network errors**: Retry with exponential backoff
- **Token expired**: Automatic refresh

### Backend Errors

- **401 Unauthorized**: Missing or invalid token
- **403 Forbidden**: Valid token but insufficient permissions
- **503 Service Unavailable**: Supabase service down

## Best Practices

### Frontend
1. Always use `useAuth()` hook for auth state
2. Use `authenticatedFetch()` for API calls
3. Show loading states during auth operations
4. Handle errors gracefully with user-friendly messages
5. Clear sensitive data on sign out

### Backend
1. Use `authenticateUser` for protected endpoints
2. Use `optionalAuthenticate` for public endpoints with optional auth
3. Never expose service role key to frontend
4. Validate user permissions beyond just authentication
5. Log authentication events for security monitoring

## Testing

### Frontend Testing

```typescript
// Mock Supabase client
import { supabase } from './lib/supabase';

// Test sign in
const { error } = await supabase.auth.signInWithPassword({
  email: 'test@example.com',
  password: 'password123',
});
```

### Backend Testing

```typescript
// Test authenticated endpoint
const response = await fetch('https://api.example.com/protected', {
  headers: {
    'Authorization': `Bearer ${token}`,
  },
});
```

## Troubleshooting

### Common Issues

1. **"Missing Supabase environment variables"**
   - Ensure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set

2. **"Invalid or expired token"**
   - Token may have expired, try signing in again
   - Check token refresh is working

3. **"Email not confirmed"**
   - Check spam folder for confirmation email
   - Resend confirmation email from Supabase dashboard

4. **CORS errors**
   - Ensure backend CORS allows frontend origin
   - Check `ALLOWED_ORIGINS` environment variable

## Migration Notes

- All API calls now use `authenticatedFetch()` which automatically includes auth tokens
- Backend endpoints can use `authenticateUser` or `optionalAuthenticate` middleware
- User state is managed through `AuthContext` - no need for manual token management
- Protected components should use `ProtectedRoute` wrapper

## Future Enhancements

- [ ] Social OAuth providers (Google, GitHub, etc.)
- [ ] Two-factor authentication
- [ ] Session management UI
- [ ] Remember me functionality
- [ ] Account deletion
- [ ] Email change flow

