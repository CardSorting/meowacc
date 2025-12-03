# Frontend Next Steps: Complete Setup Guide

This document outlines the next steps to configure and deploy the frontend application with the new webhook-based backend architecture.

## ✅ Backend Status

The backend is ready with:
- ✅ Webhooks configured and active
- ✅ Edge Functions deployed (`process-analyze-job`, `process-generate-job`)
- ✅ Service role key configured
- ✅ Job queue system operational
- ✅ API endpoints ready at `https://api.meowacc.com`

## 🔧 Frontend Configuration Steps

### 1. Environment Variables Setup

Create a `.env.local` file in the frontend directory:

```bash
cd /Users/bozoegg/Desktop/kawaii-meme-maker-2000
cp env.example .env.local
```

**Required Environment Variables:**

```bash
# ============================================
# Supabase Configuration (Required)
# ============================================
# Get from: https://app.supabase.com/project/ncfeqbpzbfvpnngpargs/settings/api
VITE_SUPABASE_URL=https://ncfeqbpzbfvpnngpargs.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5jZmVxYnB6YmZ2cG5uZ3BhcmdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2MzQyNDAsImV4cCI6MjA4MDIxMDI0MH0.4f5n5KZ0-UWhmicF2RFxO2ZwwsquG2h9YWycBUpjrPA

# ============================================
# Backend API Configuration (Required)
# ============================================
# Backend API URL - endpoint for submitting AI jobs
VITE_API_URL=https://api.meowacc.com

# Backend Archive API URL - endpoint for archiving images
VITE_ARCHIVE_API_URL=https://api.meowacc.com/v1/archive

# ============================================
# Google Gemini API Key (Optional for Frontend)
# ============================================
# Note: This is no longer required in frontend since backend handles AI calls
# But kept for backward compatibility if needed
GEMINI_API_KEY=your_gemini_api_key_here
```

**Quick Setup Command:**

```bash
cat > .env.local << 'EOF'
VITE_SUPABASE_URL=https://ncfeqbpzbfvpnngpargs.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5jZmVxYnB6YmZ2cG5uZ3BhcmdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2MzQyNDAsImV4cCI6MjA4MDIxMDI0MH0.4f5n5KZ0-UWhmicF2RFxO2ZwwsquG2h9YWycBUpjrPA
VITE_API_URL=https://api.meowacc.com
VITE_ARCHIVE_API_URL=https://api.meowacc.com/v1/archive
EOF
```

### 2. Verify Supabase Authentication Configuration

Ensure Supabase Auth is properly configured:

#### Check Site URL and Redirect URLs

1. Go to: https://app.supabase.com/project/ncfeqbpzbfvpnngpargs/auth/url-configuration
2. Verify **Site URL**:
   - Local: `http://localhost:3000`
   - Production: `https://meowacc.com` (or your domain)

3. Verify **Redirect URLs** include:
   - Local: `http://localhost:3000/auth/callback`
   - Production: `https://meowacc.com/auth/callback` (or your domain)

#### Enable Email Auth

1. Go to: https://app.supabase.com/project/ncfeqbpzbfvpnngpargs/auth/providers
2. Ensure **Email** provider is enabled
3. Configure email templates if desired (optional)

### 3. Install Dependencies

```bash
cd /Users/bozoegg/Desktop/kawaii-meme-maker-2000
npm install
```

### 4. Test Local Development

Start the development server:

```bash
npm run dev
```

The app should be available at `http://localhost:3000`

**Test Checklist:**
- [ ] App loads without errors
- [ ] Supabase connection works (check browser console)
- [ ] Authentication flow works (sign up/in)
- [ ] Can submit analyze job
- [ ] Can submit generate job
- [ ] Job status polling works
- [ ] Images display correctly

### 5. Verify API Integration

Test the API endpoints are accessible:

```bash
# Test backend health
curl https://api.meowacc.com/health

# Test analyze endpoint (requires auth token)
# Get token from browser after logging in, then:
curl -X POST https://api.meowacc.com/v1/ai/analyze \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_AUTH_TOKEN" \
  -d '{"image": "base64-encoded-image"}'
```

### 6. Frontend-Backend Integration Flow

Understand how the frontend integrates with the backend:

```
┌─────────────┐
│   Frontend  │
│  (React)    │
└──────┬──────┘
       │
       │ 1. User uploads image
       ▼
┌─────────────────┐
│  Analyze Job    │
│  POST /v1/ai/   │
│     analyze     │
└──────┬──────────┘
       │
       │ 2. Backend creates job
       │    in job_queue table
       ▼
┌─────────────────┐
│  Webhook Trigger│
│  (Automatic)    │
└──────┬──────────┘
       │
       │ 3. Edge Function called
       ▼
┌─────────────────┐
│ process-analyze │
│   -job Edge Fn  │
└──────┬──────────┘
       │
       │ 4. Frontend polls status
       │    GET /v1/ai/jobs/{id}
       ▼
┌─────────────────┐
│  Job Complete   │
│  Result Returned│
└─────────────────┘
```

### 7. Key Frontend Files to Review

#### Authentication
- `lib/supabase.ts` - Supabase client configuration
- `lib/auth.ts` - Authentication utilities
- `contexts/AuthContext.tsx` - Auth state management
- `components/auth/` - Auth UI components

#### API Integration
- `hooks/useImageGeneration.ts` - Main hook for image generation
  - `analyzeImage()` - Submits analyze job
  - `generateImage()` - Submits generate job
  - `pollJobStatus()` - Polls job status with adaptive intervals

#### API Endpoints Used
- `POST /v1/ai/analyze` - Submit analyze job
- `POST /v1/ai/generate` - Submit generate job
- `GET /v1/ai/jobs/{jobId}` - Get job status
- `POST /v1/archive` - Archive generated image

### 8. Production Deployment

#### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

#### Deploy to Cloud Run

Use the existing deployment script:

```bash
./deploy.sh
```

Or manually:

```bash
# Set environment variables
export GCP_PROJECT_ID=your-project-id
export ARCHIVE_API_URL=https://api.meowacc.com/v1/archive

# Build and deploy
gcloud builds submit --tag gcr.io/$GCP_PROJECT_ID/meowacc-frontend
gcloud run deploy meowacc-frontend \
  --image gcr.io/$GCP_PROJECT_ID/meowacc-frontend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

#### Environment Variables for Production

**Build-time variables** (set during Docker build):
- `VITE_ARCHIVE_API_URL` - Archive API endpoint
- `GEMINI_API_KEY` - (Optional, backend handles this now)

**Note:** Since Vite embeds environment variables at build time, you need to rebuild if you change `VITE_*` variables.

### 9. Testing the Complete Flow

#### Test Analyze Flow

1. **Upload an image** in the frontend
2. **Click "Analyze"** button
3. **Verify:**
   - Job is submitted to backend
   - Job appears in `job_queue` table (check Supabase dashboard)
   - Webhook triggers Edge Function (check Edge Functions logs)
   - Job status updates from `pending` → `processing` → `completed`
   - Analysis result appears in frontend

#### Test Generate Flow

1. **After analysis**, click "Generate" button
2. **Verify:**
   - Generate job is submitted
   - Job appears in `job_queue` with `queue_name = 'ai.generate'`
   - Webhook triggers `process-generate-job` Edge Function
   - Generated image appears in frontend
   - Image is archived to Supabase Storage

### 10. Monitoring and Debugging

#### Check Frontend Console

Open browser DevTools → Console to see:
- API request logs
- Authentication status
- Job polling updates
- Any errors

#### Check Backend Logs

```bash
# View Cloud Run logs
gcloud logging read "resource.type=cloud_run_revision AND resource.labels.service_name=meowacc-backend" --limit 50
```

#### Check Supabase

1. **Edge Functions Logs:**
   - Go to: https://app.supabase.com/project/ncfeqbpzbfvpnngpargs/functions
   - Click on function → Logs

2. **Database:**
   - Check `job_queue` table for job status
   - Check `jobs` table for job results
   - Check `net._http_response` for webhook requests

3. **Webhook Health:**
   ```sql
   SELECT * FROM net._http_response 
   ORDER BY created DESC 
   LIMIT 10;
   ```

### 11. Common Issues and Solutions

#### Issue: "Missing Supabase environment variables"

**Solution:**
- Ensure `.env.local` exists with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Restart dev server after adding variables

#### Issue: "Authentication not working"

**Solution:**
- Check Supabase Auth URL configuration
- Verify redirect URLs are correct
- Check browser console for auth errors

#### Issue: "Jobs stuck in pending"

**Solution:**
- Check webhook triggers are active
- Verify service role key is configured
- Check Edge Functions logs for errors
- Verify `GEMINI_API_KEY` is set in Edge Functions

#### Issue: "API requests failing"

**Solution:**
- Verify `VITE_API_URL` is correct
- Check backend is running and accessible
- Verify CORS is configured on backend
- Check authentication token is valid

#### Issue: "Images not displaying"

**Solution:**
- Check Supabase Storage bucket exists
- Verify RLS policies allow public read
- Check image URLs are correct
- Verify archive API is working

### 12. Performance Optimization

The frontend already includes optimizations:

- ✅ **Adaptive polling** - Polls faster when job is processing
- ✅ **Exponential backoff** - Reduces polling frequency when idle
- ✅ **Lightweight mode** - Only fetches full result when job completes
- ✅ **Image compression** - Compresses images before sending
- ✅ **Token caching** - Caches auth tokens to reduce API calls
- ✅ **Request deduplication** - Prevents duplicate submissions

### 13. Security Checklist

**📋 Detailed Security Investigation:** See [SECURITY_INVESTIGATION.md](./SECURITY_INVESTIGATION.md) for comprehensive analysis.

**Quick Status:**
- [x] Supabase RLS policies configured ✅ (unauthenticated access removed)
- [x] Authentication required for API endpoints ✅ (AI endpoints now require auth)
- [x] CORS configured on backend ✅ (ALLOWED_ORIGINS set in production)
- [x] Environment variables not exposed in client bundle ✅
- [x] HTTPS enabled in production ✅ (automatic with Cloud Run)
- [x] Secure headers configured ✅ (CSP, HSTS, etc.)

**✅ All Security Improvements Applied:**
1. ✅ **RLS Policies Tightened** - Migration `tighten_rls_policies_security` applied
2. ✅ **AI Endpoints Require Auth** - Changed from `optionalAuthenticate` to `authenticateUser`
3. ✅ **CORS Configured** - `ALLOWED_ORIGINS` set to `https://meowacc.com,https://www.meowacc.com` in Cloud Run

**All security checklist items are complete!** 🎉

### 14. Next Steps After Setup

1. **Test end-to-end flow** with real images
2. **Monitor performance** and adjust polling intervals if needed
3. **Set up error tracking** (e.g., Sentry)
4. **Configure analytics** (e.g., Google Analytics)
5. **Set up alerts** for failed jobs
6. **Optimize images** for faster loading
7. **Add user feedback** for job status

## 📚 Additional Resources

- **Backend Webhooks**: `/Users/bozoegg/Desktop/meowacc/NEXT_STEPS_WEBHOOKS.md`
- **Supabase Auth Setup**: `AUTH_SETUP.md`
- **Deployment Guide**: `DEPLOYMENT.md`
- **Troubleshooting**: `TROUBLESHOOTING.md`
- **Supabase Dashboard**: https://app.supabase.com/project/ncfeqbpzbfvpnngpargs

## ✅ Verification Checklist

Before considering setup complete:

- [ ] `.env.local` file created with all required variables
- [ ] Dependencies installed (`npm install`)
- [ ] Local dev server runs without errors
- [ ] Authentication works (sign up/in)
- [ ] Analyze job submission works
- [ ] Generate job submission works
- [ ] Job status polling works
- [ ] Images display correctly
- [ ] Archive upload works
- [ ] Production build succeeds
- [ ] Production deployment works

## 🚀 Ready to Go!

Once all checklist items are complete, your frontend is ready to use with the new webhook-based backend architecture. The system will automatically process jobs via webhooks, providing a seamless user experience.

