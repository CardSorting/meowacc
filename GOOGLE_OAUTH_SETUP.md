# Google OAuth Setup Guide for Supabase

This guide explains how to configure Google OAuth credentials in Google Cloud Console for use with Supabase Authentication.

## Overview

When using Google OAuth with Supabase, you need to configure two types of URLs in Google Cloud Console:

1. **Authorized JavaScript origins** - The frontend URLs where users initiate the OAuth flow
2. **Authorized redirect URIs** - The callback URL where Google redirects after authentication (this is always your Supabase auth endpoint)

---

## Prerequisites

1. A Google Cloud Platform (GCP) account
2. A Google Cloud project
3. A Supabase project with Google OAuth provider enabled
4. Your Supabase project reference ID (found in your Supabase project URL)

---

## Step 1: Get Your Supabase Project Reference

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Go to **Settings** → **API**
4. Your **Project URL** will look like: `https://abcdefghijklmnop.supabase.co`
5. The part before `.supabase.co` is your **Project Reference** (e.g., `abcdefghijklmnop`)

**Save this Project Reference** - you'll need it for the redirect URI.

---

## Step 2: Create OAuth 2.0 Credentials in Google Cloud Console

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Select your project (or create a new one)
3. Navigate to **APIs & Services** → **Credentials**
4. Click **+ CREATE CREDENTIALS** → **OAuth client ID**
5. If prompted, configure the OAuth consent screen first:
   - Choose **External** (unless you have a Google Workspace)
   - Fill in required fields:
     - **App name**: Your app name (e.g., "Kawaii Meme Maker")
     - **User support email**: Your email
     - **Developer contact information**: Your email
   - Click **Save and Continue**
   - Add scopes if needed (Supabase handles this automatically)
   - Add test users if your app is in testing mode
   - Click **Save and Continue**
6. Back in **Credentials**, select **Web application** as the application type
7. Give it a name (e.g., "Supabase OAuth Client")

---

## Step 3: Configure Authorized JavaScript Origins

**Authorized JavaScript origins** are the frontend URLs where users can initiate the Google OAuth flow. These are the origins of your application.

### Production Origins

Add these for your production domain:

```
https://meowacc.com
https://www.meowacc.com
```

### Development Origins

Add these for local development:

```
http://localhost:3000
http://localhost:5173
```

### Complete List

In the **Authorized JavaScript origins** section, add:

```
https://meowacc.com
https://www.meowacc.com
http://localhost:3000
http://localhost:5173
```

**Important Notes:**
- ✅ Include protocol (`http://` or `https://`)
- ✅ No trailing slashes
- ✅ No paths (just origin: protocol + domain + port)
- ✅ Include both `www` and non-`www` variants for production
- ✅ Include all development ports you use

---

## Step 4: Configure Authorized Redirect URIs

**Authorized redirect URIs** are where Google redirects users after they authenticate. For Supabase, this is **always** your Supabase auth callback endpoint.

### The Redirect URI Format

```
https://[YOUR_PROJECT_REF].supabase.co/auth/v1/callback
```

Replace `[YOUR_PROJECT_REF]` with your actual Supabase project reference.

### Example

If your Supabase project URL is `https://abcdefghijklmnop.supabase.co`, then your redirect URI is:

```
https://abcdefghijklmnop.supabase.co/auth/v1/callback
```

### Configuration

In the **Authorized redirect URIs** section, add **ONLY** this one URI:

```
https://[YOUR_PROJECT_REF].supabase.co/auth/v1/callback
```

**Important Notes:**
- ✅ **Only one redirect URI is needed** - Supabase handles routing to your frontend
- ✅ Must match exactly (including `/auth/v1/callback` path)
- ✅ Use `https://` (never `http://`)
- ✅ No trailing slash
- ✅ This is the **only** redirect URI you need - Supabase will then redirect to your frontend callback URL

---

## Step 5: Get Your OAuth Credentials

After creating the OAuth client:

1. You'll see a popup with your **Client ID** and **Client Secret**
2. **Copy both** - you'll need them for Supabase
3. The Client ID looks like: `123456789-abcdefghijklmnop.apps.googleusercontent.com`
4. The Client Secret looks like: `GOCSPX-abcdefghijklmnopqrstuvwxyz`

**⚠️ Security Note:** Keep your Client Secret secure. Never commit it to version control.

---

## Step 6: Configure Google OAuth in Supabase

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Navigate to **Authentication** → **Providers**
4. Find **Google** in the list and click to configure
5. Toggle **Enable Google provider** to ON
6. Enter your **Client ID** (from Google Cloud Console)
7. Enter your **Client Secret** (from Google Cloud Console)
8. Click **Save**

---

## Step 7: Verify Supabase Redirect URLs

Even though Google redirects to Supabase first, you still need to configure your frontend callback URLs in Supabase:

1. In Supabase Dashboard, go to **Authentication** → **URL Configuration**
2. Ensure these **Redirect URLs** are configured:

**Production:**
```
https://meowacc.com/auth/callback
https://meowacc.com/auth/callback/*
https://www.meowacc.com/auth/callback
https://www.meowacc.com/auth/callback/*
```

**Development:**
```
http://localhost:3000/auth/callback
http://localhost:3000/auth/callback/*
http://localhost:5173/auth/callback
http://localhost:5173/auth/callback/*
```

This is where Supabase redirects users after processing the OAuth callback from Google.

---

## Complete Configuration Summary

### Google Cloud Console Configuration

**OAuth 2.0 Client ID Settings:**

**Authorized JavaScript origins:**
```
https://meowacc.com
https://www.meowacc.com
http://localhost:3000
http://localhost:5173
```

**Authorized redirect URIs:**
```
https://[YOUR_PROJECT_REF].supabase.co/auth/v1/callback
```

### Supabase Dashboard Configuration

**Authentication → Providers → Google:**
- ✅ Enable Google provider: **ON**
- ✅ Client ID: `[YOUR_GOOGLE_CLIENT_ID]`
- ✅ Client Secret: `[YOUR_GOOGLE_CLIENT_SECRET]`

**Authentication → URL Configuration → Redirect URLs:**
```
https://meowacc.com/auth/callback
https://meowacc.com/auth/callback/*
https://www.meowacc.com/auth/callback
https://www.meowacc.com/auth/callback/*
http://localhost:3000/auth/callback
http://localhost:3000/auth/callback/*
http://localhost:5173/auth/callback
http://localhost:5173/auth/callback/*
```

---

## OAuth Flow Explanation

Understanding the flow helps with troubleshooting:

```
1. User clicks "Sign in with Google" on your frontend
   └─> Frontend: https://meowacc.com

2. Frontend redirects to Supabase OAuth endpoint
   └─> Supabase: https://[PROJECT_REF].supabase.co/auth/v1/authorize?provider=google

3. Supabase redirects to Google OAuth
   └─> Google: accounts.google.com/o/oauth2/v2/auth

4. User authenticates with Google

5. Google redirects back to Supabase callback
   └─> Supabase: https://[PROJECT_REF].supabase.co/auth/v1/callback
   └─> This is the "Authorized redirect URI" in Google Cloud Console

6. Supabase processes the OAuth response and creates a session

7. Supabase redirects to your frontend callback
   └─> Frontend: https://meowacc.com/auth/callback
   └─> This is the "Redirect URL" in Supabase Dashboard

8. Frontend handles the callback and completes authentication
```

**Key Points:**
- Google redirects to **Supabase** (not your frontend directly)
- Supabase then redirects to **your frontend**
- This is why you need different URLs in different places

---

## Testing the Configuration

### 1. Test in Development

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to your login page
3. Click "Sign in with Google"
4. You should be redirected to Google
5. After authentication, you should be redirected back to `http://localhost:3000/auth/callback` (or your dev port)

### 2. Test in Production

1. Deploy your application
2. Navigate to `https://meowacc.com`
3. Click "Sign in with Google"
4. You should be redirected to Google
5. After authentication, you should be redirected back to `https://meowacc.com/auth/callback`

### 3. Common Issues

**Issue: "redirect_uri_mismatch" error**

**Solution:**
- Verify the redirect URI in Google Cloud Console exactly matches: `https://[PROJECT_REF].supabase.co/auth/v1/callback`
- Check for typos, trailing slashes, or protocol mismatches
- Ensure you're using the correct project reference

**Issue: "Invalid origin" error**

**Solution:**
- Verify all your frontend URLs are in "Authorized JavaScript origins"
- Check for protocol mismatches (http vs https)
- Ensure no trailing slashes

**Issue: OAuth works but user isn't redirected back to frontend**

**Solution:**
- Verify redirect URLs are configured in Supabase Dashboard
- Check that your frontend callback route (`/auth/callback`) exists and handles the callback
- Verify the callback URL matches exactly what's in Supabase

**Issue: "OAuth provider not enabled"**

**Solution:**
- Go to Supabase Dashboard → Authentication → Providers
- Ensure Google provider is enabled
- Verify Client ID and Client Secret are correct

---

## Security Best Practices

1. **Never commit secrets:**
   - Keep Google Client Secret secure
   - Use environment variables in production
   - Never commit `.env` files

2. **Use HTTPS in production:**
   - Always use `https://` for production origins
   - Never use `http://` in production

3. **Limit origins and redirects:**
   - Only add origins you actually use
   - Remove unused development URLs from production OAuth client
   - Regularly audit your OAuth configuration

4. **Rotate credentials:**
   - Rotate Client Secret periodically
   - Update Supabase when you rotate credentials

5. **Monitor OAuth usage:**
   - Check Google Cloud Console → APIs & Services → Credentials → OAuth 2.0 Client IDs → Your client → Usage
   - Monitor Supabase Dashboard → Authentication → Logs

---

## Quick Reference Checklist

Before going live, verify:

- [ ] Google Cloud Console OAuth client created
- [ ] Authorized JavaScript origins added (production + development)
- [ ] Authorized redirect URI added: `https://[PROJECT_REF].supabase.co/auth/v1/callback`
- [ ] Google OAuth provider enabled in Supabase
- [ ] Client ID and Client Secret configured in Supabase
- [ ] Redirect URLs configured in Supabase Dashboard
- [ ] Tested OAuth flow in development
- [ ] Tested OAuth flow in production
- [ ] No console errors during OAuth flow
- [ ] Users can successfully sign in with Google

---

## Additional Resources

- [Supabase OAuth Documentation](https://supabase.com/docs/guides/auth/social-login/auth-google)
- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Google Cloud Console](https://console.cloud.google.com)
- [Supabase Dashboard](https://app.supabase.com)

---

## Support

If you encounter issues:

1. Check the browser console for errors
2. Check Supabase Dashboard → Authentication → Logs
3. Verify all URLs match exactly (no typos, correct protocol)
4. Ensure OAuth consent screen is configured
5. Check that your Google Cloud project has OAuth consent screen approved (if in production)

---

**Last Updated:** Generated for meowacc.com with Supabase Google OAuth setup
**Project:** kawaii-meme-maker-2000
**Domain:** meowacc.com

