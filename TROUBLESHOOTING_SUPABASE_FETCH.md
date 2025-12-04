# Troubleshooting "Failed to fetch" Error with Supabase

## Problem

When attempting to sign up or authenticate, you may encounter:
```
TypeError: Failed to fetch
```

**⚠️ IMPORTANT:** This error message can be misleading! It may not be a network issue.

## Root Cause Identified (December 2024)

After investigation via Supabase MCP, the actual issue was:

**Database Error:** The `create_user_profile()` trigger function was failing during signup because it couldn't find the `user_profiles` table due to a `search_path` issue in the `SECURITY DEFINER` function.

**Error in Logs:**
```
ERROR: relation "user_profiles" does not exist (SQLSTATE 42P01)
500: Database error saving new user
```

**Solution Applied:**
- Fixed the `create_user_profile()` function to use fully qualified table name (`public.user_profiles`)
- Added explicit `SET search_path` to the function
- Migration applied: `fix_create_user_profile_schema_qualifier`

**Status:** ✅ **FIXED** - Signup should now work correctly.

## Other Possible Root Causes

1. **Database Trigger/Function Errors** - Functions with `SECURITY DEFINER` may have search_path issues (✅ FIXED)
2. **Missing or Incorrect Supabase URL** - The `VITE_SUPABASE_URL` environment variable is not set or incorrect
3. **CORS Configuration** - Supabase project doesn't allow requests from your domain
4. **Project Status** - Supabase project is paused or inactive
5. **Network Issues** - Internet connectivity problems or firewall blocking requests
6. **Build Configuration** - Environment variables not properly injected during build

## Solutions

### 1. Verify Environment Variables

**Check in Browser Console:**
Open your browser's developer console and check:
```javascript
console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL);
console.log('Supabase Key:', import.meta.env.VITE_SUPABASE_ANON_KEY?.substring(0, 20) + '...');
```

**Expected Output:**
- URL should be: `https://[project-ref].supabase.co`
- Key should start with: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

**If variables are undefined:**
- Check `.env.local` file exists in the frontend directory
- Verify variables are prefixed with `VITE_`
- Rebuild the application after adding environment variables

### 2. Check Supabase Project Status

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Check if the project is **Active** (not paused)
4. If paused, click **Restore** to activate it

### 3. Verify CORS Configuration

Supabase automatically allows requests from any origin for the Auth API, but you should verify:

1. Go to **Settings** → **API** in Supabase Dashboard
2. Check **Project URL** matches your `VITE_SUPABASE_URL`
3. Verify **Site URL** is set correctly:
   - Production: `https://meowacc.com`
   - Development: `http://localhost:3000` (or your dev port)

### 4. Check Build Configuration

**For Production Builds:**

Verify environment variables are passed during build:

```bash
# Check deploy.sh or cloudbuild.yaml
# Should include:
--substitutions=_VITE_SUPABASE_URL="${VITE_SUPABASE_URL}",_VITE_SUPABASE_ANON_KEY="${VITE_SUPABASE_ANON_KEY}"
```

**For Local Development:**

Create `.env.local` file:
```bash
VITE_SUPABASE_URL=https://ncfeqbpzbfvpnngpargs.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. Network Diagnostics

**Test Supabase Connection:**

Open browser console and run:
```javascript
fetch('https://ncfeqbpzbfvpnngpargs.supabase.co/auth/v1/health')
  .then(r => r.json())
  .then(console.log)
  .catch(console.error);
```

**Expected:** Should return a response (even if 401/403, that means connection works)

**If it fails:**
- Check internet connection
- Verify firewall isn't blocking requests
- Try from a different network

### 6. Enhanced Error Logging

The updated code now provides better error messages. Check the browser console for:

```
Supabase Fetch Error: {
  message: "...",
  url: "...",
  supabaseUrl: "...",
  errorType: "...",
  isNetworkError: true/false
}
```

This will help identify the exact issue.

## Quick Fixes

### Fix 1: Rebuild with Correct Environment Variables

```bash
cd /Users/bozoegg/Desktop/kawaii-meme-maker-2000

# Ensure .env.local exists with correct values
cat > .env.local << 'EOF'
VITE_SUPABASE_URL=https://ncfeqbpzbfvpnngpargs.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5jZmVxYnB6YmZ2cG5uZ3BhcmdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2MzQyNDAsImV4cCI6MjA4MDIxMDI0MH0.4f5n5KZ0-UWhmicF2RFxO2ZwwsquG2h9YWycBUpjrPA
EOF

# Rebuild
npm run build
```

### Fix 2: Verify Supabase Project is Active

1. Visit: https://app.supabase.com/project/ncfeqbpzbfvpnngpargs
2. Check project status
3. If paused, restore it

### Fix 3: Check Deployment Configuration

For production deployments, verify the build process includes environment variables:

```bash
# Check deploy.sh
grep -A 5 "VITE_SUPABASE" deploy.sh

# Should show variables being passed to build
```

## Verification Steps

After applying fixes, verify:

1. ✅ Browser console shows Supabase URL is set
2. ✅ Network tab shows requests to `*.supabase.co`
3. ✅ No CORS errors in console
4. ✅ Sign up form shows appropriate error messages (not generic "Failed to fetch")

## Common Error Messages

| Error | Cause | Solution |
|-------|-------|----------|
| `Failed to fetch` | Network/CORS issue | Check Supabase URL, project status, CORS config |
| `Missing Supabase environment variables` | Env vars not set | Add to `.env.local` or build args |
| `Invalid Supabase URL format` | URL doesn't start with http/https | Fix URL format |
| `User already registered` | Email exists | Use different email or sign in |
| `Password too weak` | Password doesn't meet requirements | Use stronger password |

## Still Having Issues?

1. **Check Supabase Status Page:** https://status.supabase.com
2. **Review Supabase Logs:** Dashboard → Logs → API Logs
3. **Test with curl:**
   ```bash
   curl -X POST 'https://ncfeqbpzbfvpnngpargs.supabase.co/auth/v1/signup' \
     -H "apikey: YOUR_ANON_KEY" \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"test123456"}'
   ```
4. **Contact Support:** Check Supabase Discord or support channels

## Related Files

- `lib/supabase.ts` - Supabase client configuration
- `contexts/AuthContext.tsx` - Authentication logic
- `components/auth/SignupForm.tsx` - Sign up form
- `deploy.sh` - Deployment script with env var handling
- `vite.config.ts` - Build configuration

## Last Updated

This guide was created to address "Failed to fetch" errors during authentication.
