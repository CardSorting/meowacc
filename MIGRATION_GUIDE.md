# Complete Cloud Run Migration Guide

## 🎯 Overview

This guide documents the complete migration to Google Cloud Run following all best practices for 2024-2025. The migration includes optimized configurations, improved security, better performance, and comprehensive observability.

## 📋 What's Included

### New Optimized Files

1. **`cloudrun-service-optimized.yaml`** - Production-ready service configuration
   - Gen2 execution environment
   - CPU boost for faster cold starts
   - CPU throttling for cost optimization
   - Comprehensive health checks
   - Optimized resource allocation

2. **`Dockerfile.optimized`** - Enhanced Docker build
   - Better layer caching
   - Smaller final image
   - Optimized build process
   - Build metadata labels

3. **`cloudbuild-optimized.yaml`** - Enhanced Cloud Build config
   - Declarative deployment
   - Automatic fallback
   - Health check verification
   - Better error handling

4. **`migrate-cloudrun.sh`** - Complete migration script
   - Automated migration process
   - Validation and verification
   - Health check testing
   - Service information display

## 🚀 Quick Migration

### Option 1: Automated Migration (Recommended)

```bash
export GCP_PROJECT_ID=your-project-id
export GEMINI_API_KEY=your-api-key
./migrate-cloudrun.sh
```

This script handles everything automatically:
- ✅ Validates prerequisites
- ✅ Enables required APIs
- ✅ Builds optimized image
- ✅ Deploys with optimized configuration
- ✅ Verifies health endpoints
- ✅ Displays service information

### Option 2: Manual Step-by-Step

Follow the detailed steps below for manual migration.

## 📝 Detailed Migration Steps

### Step 1: Prerequisites

#### 1.1 Verify GCP Setup

```bash
# Check authentication
gcloud auth list

# Set project
gcloud config set project YOUR_PROJECT_ID

# Verify billing
gcloud billing accounts list
```

#### 1.2 Enable Required APIs

```bash
export PROJECT_ID=your-project-id

gcloud services enable cloudbuild.googleapis.com --project=$PROJECT_ID
gcloud services enable run.googleapis.com --project=$PROJECT_ID
gcloud services enable secretmanager.googleapis.com --project=$PROJECT_ID
gcloud services enable containerregistry.googleapis.com --project=$PROJECT_ID
```

#### 1.3 Verify Permissions

Ensure you have these roles:
- `roles/run.admin`
- `roles/cloudbuild.builds.builder`
- `roles/storage.admin`
- `roles/iam.serviceAccountUser`

```bash
# Check your roles
gcloud projects get-iam-policy $PROJECT_ID \
  --flatten="bindings[].members" \
  --filter="bindings.members:user:YOUR_EMAIL" \
  --format="table(bindings.role)"
```

### Step 2: Prepare Configuration

#### 2.1 Set Environment Variables

```bash
export GCP_PROJECT_ID=your-project-id
export GCP_PROJECT_NUMBER=$(gcloud projects describe $GCP_PROJECT_ID --format='value(projectNumber)')
export GEMINI_API_KEY=your-api-key
export ARCHIVE_API_URL=https://api.meowacc.com/v1/archive
export REGION=us-central1
```

#### 2.2 Prepare Service YAML

The service YAML has placeholders that need to be replaced:

```bash
# Option A: Use the migration script (automatic)
./migrate-cloudrun.sh

# Option B: Manual replacement
sed -e "s/PROJECT_ID/$GCP_PROJECT_ID/g" \
    -e "s/PROJECT_NUMBER/$GCP_PROJECT_NUMBER/g" \
    cloudrun-service-optimized.yaml > service-deploy.yaml
```

### Step 3: Build and Deploy

#### 3.1 Build Docker Image

```bash
# Using optimized Cloud Build config
gcloud builds submit \
  --config=cloudbuild-optimized.yaml \
  --substitutions=_GEMINI_API_KEY="${GEMINI_API_KEY}",_DOCKERFILE="Dockerfile.optimized" \
  --region=$REGION
```

#### 3.2 Deploy Service

**Option A: Declarative Deployment (Recommended)**

```bash
gcloud run services replace cloudrun-service-optimized.yaml \
  --region=$REGION \
  --platform=managed
```

**Option B: Imperative Deployment (Fallback)**

```bash
gcloud run deploy meowacc-frontend \
  --image gcr.io/$GCP_PROJECT_ID/meowacc-frontend:latest \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated \
  --memory 512Mi \
  --cpu 1 \
  --timeout 300 \
  --min-instances 0 \
  --max-instances 10 \
  --concurrency 80 \
  --cpu-throttling \
  --cpu-boost \
  --port 8080 \
  --execution-environment gen2
```

### Step 4: Verify Deployment

#### 4.1 Check Service Status

```bash
gcloud run services describe meowacc-frontend \
  --region=$REGION \
  --format='table(
    metadata.name,
    status.url,
    spec.template.metadata.annotations.autoscaling\.knative\.dev/minScale,
    spec.template.metadata.annotations.autoscaling\.knative\.dev/maxScale
  )'
```

#### 4.2 Test Health Endpoints

```bash
SERVICE_URL=$(gcloud run services describe meowacc-frontend \
  --region=$REGION \
  --format='value(status.url)')

curl $SERVICE_URL/health
curl $SERVICE_URL/ready
curl $SERVICE_URL/live
```

#### 4.3 View Logs

```bash
gcloud run services logs read meowacc-frontend \
  --region=$REGION \
  --limit=50
```

## 🔄 Migration from Legacy Setup

If you have an existing deployment, follow these steps:

### Step 1: Export Current Configuration

```bash
gcloud run services describe meowacc-frontend \
  --region=$REGION \
  --format=yaml > current-config.yaml
```

### Step 2: Compare Configurations

Review differences between:
- `current-config.yaml` (your current setup)
- `cloudrun-service-optimized.yaml` (new optimized setup)

### Step 3: Test Migration in Staging

1. Deploy to a staging service first:
   ```bash
   # Update service name in YAML temporarily
   sed 's/name: meowacc-frontend/name: meowacc-frontend-staging/' \
     cloudrun-service-optimized.yaml > staging-service.yaml
   
   # Deploy staging
   gcloud run services replace staging-service.yaml --region=$REGION
   ```

2. Test thoroughly before migrating production

### Step 4: Migrate Production

Once staging is verified:
```bash
./migrate-cloudrun.sh
```

## 🎯 Best Practices Implemented

### 1. **Gen2 Execution Environment**
- Better performance
- Improved networking
- Enhanced security

### 2. **CPU Boost**
- Faster cold starts
- Better user experience
- Configured via annotation

### 3. **CPU Throttling**
- Cost optimization
- CPU allocated only during requests
- Saves money when idle

### 4. **Optimized Scaling**
- Scale to zero when idle (cost savings)
- Maximum instances cap (cost control)
- Optimal concurrency (80 for static content)

### 5. **Comprehensive Health Checks**
- Startup probe (ensures readiness)
- Liveness probe (detects crashes)
- Readiness probe (handles slow starts)

### 6. **Resource Optimization**
- Memory: 512Mi (optimal for nginx)
- CPU: 1 vCPU (sufficient for static files)
- Timeout: 300s (for long operations)

### 7. **Declarative Configuration**
- Version controlled
- Reproducible deployments
- Infrastructure as Code

## 📊 Before and After Comparison

| Aspect | Before | After |
|--------|--------|-------|
| **Configuration** | Imperative commands | Declarative YAML |
| **Execution Env** | Gen1 (default) | Gen2 (optimized) |
| **CPU Boost** | Not configured | Enabled |
| **CPU Throttling** | Not configured | Enabled |
| **Health Checks** | Basic | Comprehensive (3 probes) |
| **Resource Limits** | Manual setting | Explicitly defined |
| **Version Control** | Manual notes | Git tracked |
| **Rollback** | Manual commands | Easy via YAML |

## 🔧 Configuration Customization

### Adjust Scaling

Edit `cloudrun-service-optimized.yaml`:

```yaml
annotations:
  autoscaling.knative.dev/minScale: '1'  # Keep 1 instance always warm
  autoscaling.knative.dev/maxScale: '20' # Allow more instances
```

### Adjust Resources

```yaml
resources:
  limits:
    cpu: '2'        # Increase CPU
    memory: 1Gi     # Increase memory
```

### Add Environment Variables

```yaml
env:
- name: PORT
  value: '8080'
- name: CUSTOM_VAR
  value: 'custom-value'
```

### Use Secrets

```yaml
env:
- name: API_KEY
  valueFrom:
    secretKeyRef:
      name: api-key-secret
      key: latest
```

## 🐛 Troubleshooting

### Migration Fails

1. **Check prerequisites:**
   ```bash
   gcloud auth list
   gcloud config get-value project
   ```

2. **Verify APIs are enabled:**
   ```bash
   gcloud services list --enabled --project=$PROJECT_ID
   ```

3. **Check permissions:**
   ```bash
   gcloud projects get-iam-policy $PROJECT_ID
   ```

### Service Not Starting

1. **Check logs:**
   ```bash
   gcloud run services logs read meowacc-frontend --region=$REGION
   ```

2. **Verify health endpoints:**
   ```bash
   # Test locally first
   docker run -p 8080:8080 gcr.io/$PROJECT_ID/meowacc-frontend:latest
   curl localhost:8080/health
   ```

3. **Check resource limits:**
   - Ensure memory is sufficient
   - Verify CPU allocation

### Health Checks Failing

1. **Verify nginx configuration:**
   - Check that `/health`, `/ready`, `/live` endpoints exist
   - Ensure nginx.conf is correctly configured

2. **Check probe configuration:**
   - Adjust `failureThreshold` if startup is slow
   - Increase `timeoutSeconds` if needed

### High Costs

1. **Review scaling settings:**
   - Ensure `minScale: 0` (scale to zero)
   - Lower `maxScale` if needed

2. **Check CPU throttling:**
   - Ensure `cpu-throttling: 'true'`
   - Verify CPU is only allocated during requests

3. **Monitor usage:**
   ```bash
   # View metrics in Console
   # https://console.cloud.google.com/run
   ```

## 📚 Additional Resources

- [Cloud Run Best Practices](https://cloud.google.com/run/docs/tips)
- [Service YAML Reference](https://cloud.google.com/run/docs/reference/yaml/v1)
- [Performance Optimization](https://cloud.google.com/run/docs/tips/general)
- [Cost Optimization](https://cloud.google.com/run/docs/tips/performance)

## ✅ Migration Checklist

- [ ] GCP project created and billing enabled
- [ ] Required APIs enabled
- [ ] Permissions verified
- [ ] Environment variables set
- [ ] Service YAML prepared
- [ ] Docker image built successfully
- [ ] Service deployed successfully
- [ ] Health endpoints responding
- [ ] Logs reviewed and clean
- [ ] Monitoring configured
- [ ] Documentation updated

## 🎉 Post-Migration

After successful migration:

1. **Monitor metrics:**
   - Request latency
   - Error rates
   - Instance count
   - Cost

2. **Set up alerts:**
   - High error rates
   - Slow response times
   - Cost thresholds

3. **Document custom configurations:**
   - Any changes made
   - Environment-specific settings
   - Troubleshooting notes

4. **Plan future optimizations:**
   - CDN integration
   - Custom domain setup
   - Multi-region deployment

---

**Ready to migrate?** Run `./migrate-cloudrun.sh` or follow the manual steps above!

