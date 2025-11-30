# Cloud Run Deployment Troubleshooting Guide

This document covers common issues encountered during Cloud Run deployments and their solutions, based on real deployment experiences.

## Table of Contents

- [Permission Issues](#permission-issues)
- [Build Failures](#build-failures)
- [Container Startup Failures](#container-startup-failures)
- [Nginx Configuration Issues](#nginx-configuration-issues)
- [Environment Variables](#environment-variables)
- [DNS and Network Issues](#dns-and-network-issues)

## Permission Issues

### Issue: Cloud Build Permission Denied

**Error Message:**
```
ERROR: (gcloud.builds.submit) PERMISSION_DENIED: The caller does not have permission.
```

**Solution:**

1. **Enable Required APIs:**
   ```bash
   gcloud services enable cloudbuild.googleapis.com --project=YOUR_PROJECT_ID
   gcloud services enable run.googleapis.com --project=YOUR_PROJECT_ID
   gcloud services enable containerregistry.googleapis.com --project=YOUR_PROJECT_ID
   ```

2. **Grant Required IAM Roles:**
   ```bash
   # Grant Cloud Build permissions
   gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
     --member="user:YOUR_EMAIL" \
     --role="roles/cloudbuild.builds.editor"
   
   gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
     --member="user:YOUR_EMAIL" \
     --role="roles/cloudbuild.builds.builder"
   
   # Grant Cloud Run permissions
   gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
     --member="user:YOUR_EMAIL" \
     --role="roles/run.admin"
   
   # Grant Storage permissions
   gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
     --member="user:YOUR_EMAIL" \
     --role="roles/storage.admin"
   
   # Grant service account permissions
   gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
     --member="serviceAccount:PROJECT_NUMBER@cloudbuild.gserviceaccount.com" \
     --role="roles/storage.admin"
   ```

3. **Verify Billing is Enabled:**
   - Cloud Build, Cloud Run, and Container Registry require billing to be enabled
   - Check billing status in Google Cloud Console

### Issue: Billing Not Enabled

**Error Message:**
```
ERROR: Billing account for project is not found. Billing must be enabled...
```

**Solution:**
1. Go to [Google Cloud Console Billing](https://console.cloud.google.com/billing)
2. Link a billing account to your project
3. Wait a few minutes for the changes to propagate
4. Retry the deployment

## Build Failures

### Issue: Missing package-lock.json

**Error Message:**
```
npm error The `npm ci` command can only install with an existing package-lock.json
```

**Solution:**

1. **Generate package-lock.json:**
   ```bash
   npm install --package-lock-only
   ```

2. **Commit package-lock.json to version control:**
   ```bash
   git add package-lock.json
   git commit -m "Add package-lock.json for reproducible builds"
   ```

**Prevention:**
- Always commit `package-lock.json` to your repository
- Use `npm ci` in production builds for reproducible installs

### Issue: Invalid npm ci Syntax

**Error Message:**
```
npm warn invalid config only="production=false" set in command line options
```

**Solution:**

In your `Dockerfile`, change:
```dockerfile
# ❌ Incorrect
RUN npm ci --only=production=false

# ✅ Correct
RUN npm ci
```

The `--only=production=false` syntax is invalid. Use `npm ci` to install all dependencies (including dev dependencies) or `npm ci --omit=dev` for production-only.

### Issue: Docker Build Context Issues

**Error Message:**
```
ERROR: Cannot connect to the Docker daemon
```

**Solution:**

If building locally fails, use Cloud Build instead:
```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/service-name:latest .
```

## Container Startup Failures

### Issue: Container Failed to Start

**Error Message:**
```
ERROR: The user-provided container failed to start and listen on the port defined
```

**Common Causes and Solutions:**

1. **Check Container Logs:**
   ```bash
   gcloud run services logs read SERVICE_NAME \
     --region=REGION \
     --project=PROJECT_ID \
     --limit=50
   ```

2. **Verify Port Configuration:**
   - Cloud Run requires the container to listen on the port specified by the `PORT` environment variable (default: 8080)
   - Ensure your application listens on port 8080

3. **Check Health Check Endpoints:**
   - Ensure `/health` endpoint is accessible
   - Test locally before deploying

## Nginx Configuration Issues

### Issue: limit_conn_zone Directive Error

**Error Message:**
```
nginx: [emerg] "limit_conn_zone" directive is not allowed here
```

**Problem:**
The `limit_conn_zone` and `limit_req_zone` directives must be in the `http` context, not the `server` context.

**Solution:**

Remove rate limiting directives from the server block:
```nginx
# ❌ Incorrect - in server block
server {
    limit_conn_zone $binary_remote_addr zone=conn_limit_per_ip:10m;
    limit_req_zone $binary_remote_addr zone=req_limit_per_ip:10m rate=10r/s;
    # ...
}

# ✅ Correct - remove from server block
# Rate limiting is handled at Cloud Run platform level
server {
    # ... other directives
}
```

**Note:** Cloud Run handles rate limiting at the platform level, so these directives are not necessary in the nginx config.

### Issue: Unknown brotli_static Directive

**Error Message:**
```
nginx: [emerg] unknown directive "brotli_static"
```

**Problem:**
The `brotli_static` directive requires the `nginx-module-brotli` module, which is not included in the standard nginx Alpine image.

**Solution:**

Remove the `brotli_static` directive:
```nginx
# ❌ Incorrect
location ~* \.(js|css|...)$ {
    gzip_static on;
    brotli_static on;  # Not available in standard nginx
}

# ✅ Correct
location ~* \.(js|css|...)$ {
    gzip_static on;
    # brotli_static requires nginx-module-brotli, not available in standard image
}
```

### Issue: Host Not Found in Upstream

**Error Message:**
```
nginx: [emerg] host not found in upstream "api.example.com"
```

**Problem:**
Nginx tries to resolve upstream hosts at startup. If DNS resolution fails during container startup, nginx won't start.

**Solution:**

Use variable-based `proxy_pass` with a resolver:
```nginx
# ❌ Incorrect - DNS resolved at startup
location /api/ {
    proxy_pass https://api.example.com/;
}

# ✅ Correct - DNS resolved at request time
location /api/ {
    resolver 8.8.8.8 valid=300s;
    resolver_timeout 5s;
    set $backend "https://api.example.com";
    proxy_pass $backend/;
    proxy_http_version 1.1;
    proxy_set_header Host api.example.com;
    # ... other proxy settings
}
```

**Alternative:** If the API proxy is optional, comment it out:
```nginx
# API proxy (optional - if needed in future)
# location /api/ {
#     proxy_pass https://api.example.com/;
# }
```

### Issue: Nginx Permission Errors

**Problem:**
Nginx fails to start due to permission issues with log files or cache directories.

**Solution:**

In your `Dockerfile`, ensure proper permissions:
```dockerfile
# Set proper permissions (running as root for Cloud Run)
RUN chown -R root:root /usr/share/nginx/html \
    && chown -R root:root /var/cache/nginx \
    && chown -R root:root /var/log/nginx \
    && chown -R root:root /etc/nginx/conf.d \
    && chmod -R 755 /usr/share/nginx/html \
    && chmod -R 755 /var/cache/nginx \
    && chmod -R 755 /var/log/nginx

# Create nginx pid directory
RUN mkdir -p /var/run/nginx \
    && touch /var/run/nginx.pid \
    && chown -R root:root /var/run/nginx \
    && chmod -R 755 /var/run/nginx

# Note: Running as root is required for Cloud Run to bind to port 8080
```

## Environment Variables

### Issue: Vite Environment Variables Not Working

**Problem:**
Vite environment variables (prefixed with `VITE_`) are embedded at build time, not runtime.

**Solution:**

1. **Set build-time variables in Dockerfile:**
   ```dockerfile
   ARG VITE_ARCHIVE_API_URL=https://api.meowacc.com/v1/archive
   ENV VITE_ARCHIVE_API_URL=$VITE_ARCHIVE_API_URL
   ```

2. **Pass build args during build:**
   ```bash
   docker build --build-arg VITE_ARCHIVE_API_URL=https://api.example.com/v1/archive .
   ```

3. **Or use Cloud Build substitutions:**
   ```yaml
   # cloudbuild.yaml
   steps:
     - name: 'gcr.io/cloud-builders/docker'
       args:
         - 'build'
         - '--build-arg'
         - 'VITE_ARCHIVE_API_URL=$$_ARCHIVE_API_URL'
         - '-t'
         - 'gcr.io/$PROJECT_ID/service-name:latest'
         - '.'
   substitutions:
     _ARCHIVE_API_URL: 'https://api.example.com/v1/archive'
   ```

**Important:** If you change Vite environment variables, you must rebuild the Docker image. Setting them as Cloud Run environment variables won't work.

## DNS and Network Issues

### Issue: Domain Mapping Not Working

**Error Message:**
```
Domain mapping status: PENDING
```

**Solution:**

1. **Check DNS records:**
   ```bash
   gcloud run domain-mappings describe DOMAIN_NAME --region=REGION
   ```

2. **Verify DNS propagation:**
   ```bash
   dig DOMAIN_NAME
   nslookup DOMAIN_NAME
   ```

3. **Common DNS issues:**
   - DNS records not yet propagated (can take 15 minutes to 48 hours)
   - Incorrect DNS record values
   - Cloudflare proxy enabled (disable for initial setup)

### Issue: SSL Certificate Not Provisioned

**Problem:**
SSL certificate status shows as `PROVISIONING` or `FAILED`.

**Solution:**

1. **Wait for DNS propagation** (required before SSL can be provisioned)
2. **Check certificate status:**
   ```bash
   gcloud run domain-mappings describe DOMAIN_NAME --region=REGION
   ```
3. **Verify DNS records are correct** - Google needs to verify domain ownership
4. **Common causes:**
   - DNS not fully propagated
   - Incorrect DNS record values
   - Domain already mapped to another service

## Debugging Commands

### View Service Logs
```bash
gcloud run services logs read SERVICE_NAME \
  --region=REGION \
  --project=PROJECT_ID \
  --limit=100
```

### Check Service Status
```bash
gcloud run services describe SERVICE_NAME \
  --region=REGION \
  --project=PROJECT_ID
```

### Test Health Endpoint
```bash
curl https://SERVICE_URL/health
```

### View Build Logs
```bash
gcloud builds list --project=PROJECT_ID --limit=5
gcloud builds log BUILD_ID --project=PROJECT_ID
```

### Check IAM Permissions
```bash
gcloud projects get-iam-policy PROJECT_ID \
  --flatten="bindings[].members" \
  --filter="bindings.members:YOUR_EMAIL"
```

## Common Deployment Checklist

Before deploying, ensure:

- [ ] Billing is enabled for the project
- [ ] Required APIs are enabled (Cloud Build, Cloud Run, Container Registry)
- [ ] IAM permissions are correctly set
- [ ] `package-lock.json` exists and is committed
- [ ] Dockerfile uses correct npm commands
- [ ] Nginx configuration has no syntax errors
- [ ] Port 8080 is correctly configured
- [ ] Health check endpoint (`/health`) is working
- [ ] Environment variables are set at build time (for Vite)
- [ ] Build arguments are passed correctly

## Getting Help

If you encounter issues not covered here:

1. **Check Cloud Run logs** for specific error messages
2. **Review Cloud Build logs** for build failures
3. **Test container locally** before deploying:
   ```bash
   docker build -t test-image .
   docker run -p 8080:8080 test-image
   curl http://localhost:8080/health
   ```
4. **Consult official documentation:**
   - [Cloud Run Troubleshooting](https://cloud.google.com/run/docs/troubleshooting)
   - [Cloud Build Documentation](https://cloud.google.com/build/docs)
   - [Nginx Documentation](https://nginx.org/en/docs/)

## Summary of Fixes Applied

During the initial deployment, the following fixes were applied:

1. ✅ Generated `package-lock.json` for reproducible builds
2. ✅ Fixed Dockerfile npm command syntax (`npm ci` instead of `npm ci --only=production=false`)
3. ✅ Removed `limit_conn_zone` and `limit_req_zone` from nginx server block
4. ✅ Removed `brotli_static` directive (not available in standard nginx)
5. ✅ Fixed API proxy to use variable-based `proxy_pass` with resolver
6. ✅ Set proper file permissions in Dockerfile
7. ✅ Enabled required Google Cloud APIs
8. ✅ Granted necessary IAM roles

These fixes ensure the container starts correctly and nginx serves the React application properly on Cloud Run.

