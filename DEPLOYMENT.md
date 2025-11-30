# Deployment Guide for Kawaii Meme Maker 2000

This guide walks you through deploying the Kawaii Meme Maker 2000 frontend to Cloud Run and configuring it to be accessible at `https://meowacc.com`.

## Quick Reference

**Service Name:** `meowacc-frontend`  
**Default Region:** `us-central1`  
**Container Port:** `8080`  
**Domain:** `meowacc.com`  
**Backend API:** `https://api.meowacc.com/v1/archive`

**Quick Deploy:**
```bash
export GCP_PROJECT_ID=your-gcp-project-id
export ARCHIVE_API_URL=https://api.meowacc.com/v1/archive
./deploy.sh
```

**Setup Domain:**
```bash
./setup-domain.sh
```

## Prerequisites

1. Google Cloud SDK installed and authenticated
2. A Google Cloud project with billing enabled
3. Domain `meowacc.com` registered and DNS access
4. Backend API deployed at `https://api.meowacc.com`

## Step 1: Deploy the Frontend Service

### Option A: Using the Deployment Script (Recommended)

```bash
export GCP_PROJECT_ID=your-gcp-project-id
export ARCHIVE_API_URL=https://api.meowacc.com/v1/archive

./deploy.sh
```

The deployment script uses industry best practices with optimized settings:
- Memory: 512Mi
- CPU: 1
- Timeout: 300s (5 minutes)
- Min Instances: 0 (scales to zero)
- Max Instances: 10
- Concurrency: 80 requests per instance
- Execution Environment: Gen2

### Option B: Manual Deployment

```bash
# Set your project
gcloud config set project YOUR_PROJECT_ID

# Build and deploy
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/meowacc-frontend

gcloud run deploy meowacc-frontend \
  --image gcr.io/YOUR_PROJECT_ID/meowacc-frontend:latest \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars VITE_ARCHIVE_API_URL=https://api.meowacc.com/v1/archive \
  --memory 512Mi \
  --cpu 1 \
  --timeout 300s \
  --min-instances 0 \
  --max-instances 10 \
  --concurrency 80 \
  --cpu-throttling \
  --port 8080 \
  --execution-environment gen2
```

### Option C: Using Cloud Build (CI/CD)

For automated deployments via Cloud Build:

```bash
gcloud builds submit --config cloudbuild.yaml \
  --substitutions _ARCHIVE_API_URL=https://api.meowacc.com/v1/archive
```

After deployment, note the service URL (e.g., `https://meowacc-frontend-xxxxx-uc.a.run.app`).

## Step 2: Configure Custom Domain Mapping

For detailed DNS setup instructions, see [DNS_SETUP.md](DNS_SETUP.md) which covers:
- Creating domain mappings
- Configuring DNS records for all major providers
- Verifying DNS propagation
- Troubleshooting DNS issues

### Quick Setup

**Option A: Using the Setup Script**

```bash
export GCP_PROJECT_ID=your-gcp-project-id
./setup-domain.sh
```

**Option B: Manual Domain Mapping**

```bash
gcloud run domain-mappings create \
  --service=meowacc-frontend \
  --domain=meowacc.com \
  --region=us-central1 \
  --platform=managed
```

After creating the domain mapping, you'll need to configure DNS records. See [DNS_SETUP.md](DNS_SETUP.md) for detailed instructions for your DNS provider.

## Step 4: Verify SSL Certificate

After DNS records are propagated (can take 15 minutes to 48 hours), Google Cloud will automatically provision an SSL certificate for `meowacc.com`.

Check the status:

```bash
gcloud run domain-mappings describe meowacc.com --region=us-central1
```

Wait for the status to show `ACTIVE` and certificate status to be `ACTIVE`.

## Step 5: Test the Deployment

Once DNS has propagated and the certificate is active, test your site:

```bash
# Test health endpoint
curl https://meowacc.com/health

# Test readiness endpoint
curl https://meowacc.com/ready

# Test liveness endpoint
curl https://meowacc.com/live

# Open in browser
open https://meowacc.com
```

### Available Health Endpoints

The service provides three health check endpoints:

- **`/health`** - Basic health check (returns `healthy\n`)
- **`/ready`** - Readiness check (returns JSON: `{"status":"ready","timestamp":"..."}`)
- **`/live`** - Liveness check (returns JSON: `{"status":"alive"}`)

These endpoints are used by Cloud Run for health monitoring and can be configured in Cloud Run service settings.

## Environment Variables

The frontend uses the following environment variables:

### Build-time Variables (set during Docker build)

- `VITE_ARCHIVE_API_URL`: The backend API endpoint for archiving images (default: `https://api.meowacc.com/v1/archive`)
  - This is set via `--build-arg` in the Dockerfile
  - Can be overridden in `deploy.sh` or `cloudbuild.yaml`

### Runtime Variables (set in Cloud Run)

The frontend is a static React app, so most configuration happens at build time. However, you can update the service with:

```bash
gcloud run services update meowacc-frontend \
  --update-env-vars VITE_ARCHIVE_API_URL=https://api.meowacc.com/v1/archive \
  --region=us-central1
```

**Note:** Since Vite environment variables are embedded at build time, you'll need to rebuild and redeploy the Docker image if you change `VITE_ARCHIVE_API_URL`.

### Client-side API Keys

- `GEMINI_API_KEY`: Your Google Gemini API key (required for image generation)
  - This should be set in your `.env.local` file for local development
  - For production, consider using a secure method to inject this at runtime or use environment-specific configuration

## Troubleshooting

For detailed troubleshooting information, see [TROUBLESHOOTING.md](TROUBLESHOOTING.md) which covers:
- Permission issues and IAM configuration
- Build failures and Docker issues
- Container startup problems
- Nginx configuration errors
- Environment variable issues
- DNS and network problems

### Domain Mapping Not Working

1. **Check DNS propagation:**
   ```bash
   dig meowacc.com
   nslookup meowacc.com
   ```

2. **Verify domain mapping status:**
   ```bash
   gcloud run domain-mappings list --region=us-central1
   ```

3. **Check SSL certificate:**
   ```bash
   gcloud run domain-mappings describe meowacc.com --region=us-central1
   ```

### Service Not Accessible

1. **Verify service is running:**
   ```bash
   gcloud run services describe meowacc-frontend --region=us-central1
   ```

2. **Check service logs:**
   ```bash
   gcloud run services logs read meowacc-frontend --region=us-central1
   ```

3. **Test with service URL directly:**
   ```bash
   curl https://meowacc-frontend-xxxxx-uc.a.run.app/health
   ```

### CORS Issues with Backend

If you encounter CORS errors when uploading images:

1. Verify the backend CORS configuration includes `https://meowacc.com`
2. Check that `ALLOWED_ORIGINS` in the backend includes your frontend domain

### Build Errors

If the Docker build fails:

1. **Check Node.js version compatibility:**
   - Ensure package.json uses compatible Node version
   - Dockerfile uses Node 18 Alpine

2. **Check for missing dependencies:**
   ```bash
   npm install
   npm run build
   ```

3. **Check Docker build locally:**
   ```bash
   docker build --build-arg VITE_ARCHIVE_API_URL=https://api.meowacc.com/v1/archive -t meowacc-frontend:test .
   docker run -p 8080:8080 meowacc-frontend:test
   ```

4. **Check Cloud Build logs:**
   ```bash
   gcloud builds list --limit=5
   gcloud builds log BUILD_ID
   ```

### Environment Variable Issues

If the app isn't connecting to the backend:

1. **Verify build-time variables:**
   - Check that `VITE_ARCHIVE_API_URL` is set correctly in `deploy.sh` or `cloudbuild.yaml`
   - Remember: Vite variables must start with `VITE_` and are embedded at build time

2. **Rebuild after changing environment variables:**
   - Vite environment variables are baked into the build
   - You must rebuild the Docker image to change them

## Updating the Service

To update the service after code changes:

### Using the Deployment Script (Recommended)

```bash
export GCP_PROJECT_ID=your-gcp-project-id
export ARCHIVE_API_URL=https://api.meowacc.com/v1/archive

./deploy.sh
```

### Manual Update

```bash
# Rebuild the image
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/meowacc-frontend

# Deploy the new image
gcloud run deploy meowacc-frontend \
  --image gcr.io/YOUR_PROJECT_ID/meowacc-frontend:latest \
  --region=us-central1
```

### Using Cloud Build

```bash
gcloud builds submit --config cloudbuild.yaml \
  --substitutions _ARCHIVE_API_URL=https://api.meowacc.com/v1/archive
```

**Note:** The custom domain mapping will automatically point to the updated service. No additional configuration is needed.

## Required Permissions

Ensure your Google Cloud account has the following roles:
- `roles/run.admin` - To deploy Cloud Run services
- `roles/iam.serviceAccountUser` - To use service accounts
- `roles/dns.admin` - To manage domain mappings (if using Cloud DNS)

## Cost Considerations

- **Cloud Run** charges based on:
  - CPU and memory allocated (512Mi RAM, 1 CPU)
  - Number of requests
  - Execution time (billed per 100ms)
  - With `min-instances: 0`, you only pay when the service is handling requests
- **Cloud Build** charges for build minutes (first 120 minutes/day are free)
- **Domain mapping** is free
- **SSL certificates** are automatically provisioned and free
- **Container Registry** (GCR) storage charges apply for stored images

**Estimated costs for low-to-medium traffic:**
- Cloud Run: ~$0.00-$5/month (with scale-to-zero)
- Cloud Build: Free tier covers most deployments
- Container Registry: ~$0.10-$0.50/month for image storage

Review [Cloud Run pricing](https://cloud.google.com/run/pricing) for detailed pricing information.

## Frontend Architecture

The frontend is a React SPA (Single Page Application) served via nginx:

- **Build**: Vite builds the React app into static files
- **Server**: Nginx serves the static files and handles SPA routing
- **Port**: Cloud Run requires port 8080
- **Health Checks**: 
  - `/health` - Basic health check (returns "healthy")
  - `/ready` - Readiness check (returns JSON with status and timestamp)
  - `/live` - Liveness check (returns JSON with status)

### Security Features

The nginx configuration includes:
- Security headers (CSP, HSTS, XSS Protection, etc.)
- Gzip compression for assets
- Aggressive caching for static assets (1 year)
- Rate limiting (10 requests/second per IP)
- Request size limits (10MB max upload)

### Performance Optimizations

- Multi-stage Docker build for smaller image size
- Static asset caching with immutable cache headers
- Gzip compression enabled
- Optimized nginx configuration for Cloud Run

