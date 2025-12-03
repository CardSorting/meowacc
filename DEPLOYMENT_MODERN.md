# Modern Cloud Run Deployment Strategy

This document describes the improved, modern deployment strategy for the Meowacc Frontend using declarative configuration and best practices.

## 🎯 Overview

The modern deployment strategy includes:
- ✅ **Declarative YAML configuration** for version-controlled service definitions
- ✅ **Improved secret management** using Google Cloud Secret Manager
- ✅ **Better health checks** with startup, liveness, and readiness probes
- ✅ **Optimized builds** with better caching and BuildKit
- ✅ **Comprehensive deployment scripts** with validation and verification

## 📁 File Structure

```
kawaii-meme-maker-2000/
├── cloudrun-service.yaml          # Declarative service configuration
├── cloudrun-service.template.yaml # Template with placeholders
├── cloudbuild.yaml                # Legacy imperative build (still works)
├── cloudbuild-declarative.yaml    # Modern declarative build
├── deploy.sh                      # Legacy deployment script
├── deploy-modern.sh               # Modern deployment script
└── manage-secrets.sh              # Secret management utility
```

## 🚀 Quick Start

### Prerequisites

1. **Google Cloud SDK** installed and authenticated
2. **GCP Project** with billing enabled
3. **Required APIs** enabled:
   ```bash
   gcloud services enable cloudbuild.googleapis.com
   gcloud services enable run.googleapis.com
   gcloud services enable secretmanager.googleapis.com
   gcloud services enable containerregistry.googleapis.com
   ```

4. **IAM Permissions**:
   - `roles/run.admin`
   - `roles/cloudbuild.builds.builder`
   - `roles/secretmanager.secretAccessor`
   - `roles/storage.admin`

### Initial Setup

1. **Set environment variables:**
   ```bash
   export GCP_PROJECT_ID=your-project-id
   export GEMINI_API_KEY=your-api-key  # Or use manage-secrets.sh
   export ARCHIVE_API_URL=https://api.meowacc.com/v1/archive
   ```

2. **Set up secrets (recommended):**
   ```bash
   ./manage-secrets.sh setup
   ```

3. **Deploy:**
   ```bash
   ./deploy-modern.sh
   ```

## 📋 Deployment Methods

### Method 1: Modern Declarative Deployment (Recommended)

Uses declarative YAML configuration for version-controlled deployments:

```bash
./deploy-modern.sh
```

**Features:**
- Declarative service configuration
- Automatic project number detection
- Health check verification
- Fallback to imperative deployment if needed

### Method 2: Using Cloud Build with Declarative Config

For CI/CD pipelines:

```bash
gcloud builds submit \
  --config=cloudbuild-declarative.yaml \
  --substitutions=_GEMINI_API_KEY="${GEMINI_API_KEY}" \
  --region=us-central1
```

### Method 3: Legacy Imperative Deployment

Still supported for backward compatibility:

```bash
./deploy.sh
```

Or with Cloud Build:

```bash
gcloud builds submit \
  --config=cloudbuild.yaml \
  --substitutions=_GEMINI_API_KEY="${GEMINI_API_KEY}" \
  --region=us-central1
```

## 🔐 Secret Management

### Using Secret Manager

1. **Set up secrets:**
   ```bash
   ./manage-secrets.sh setup
   ```

2. **List secrets:**
   ```bash
   ./manage-secrets.sh list
   ```

3. **Create custom secret:**
   ```bash
   ./manage-secrets.sh create SECRET_NAME "secret-value"
   ```

### Manual Secret Setup

```bash
# Create secret
echo -n "your-api-key" | gcloud secrets create gemini-api-key \
  --project=$GCP_PROJECT_ID \
  --data-file=-

# Grant access to Cloud Run service account
PROJECT_NUMBER=$(gcloud projects describe $GCP_PROJECT_ID --format='value(projectNumber)')
gcloud secrets add-iam-policy-binding gemini-api-key \
  --project=$GCP_PROJECT_ID \
  --member="serviceAccount:${PROJECT_NUMBER}-compute@developer.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"
```

### Using Secrets in Service YAML

To use secrets from Secret Manager, update `cloudrun-service.yaml`:

```yaml
env:
  - name: GEMINI_API_KEY
    valueFrom:
      secretKeyRef:
        name: gemini-api-key
        key: latest
```

## 📝 Service Configuration

### Service YAML Structure

The `cloudrun-service.yaml` file defines the complete service configuration:

```yaml
apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: meowacc-frontend
  annotations:
    run.googleapis.com/ingress: all
    run.googleapis.com/execution-environment: gen2
    run.googleapis.com/startup-cpu-boost: 'true'
spec:
  template:
    metadata:
      annotations:
        autoscaling.knative.dev/minScale: '0'
        autoscaling.knative.dev/maxScale: '10'
    spec:
      timeoutSeconds: 300
      containerConcurrency: 80
      containers:
      - name: frontend
        image: gcr.io/PROJECT_ID/meowacc-frontend:latest
        ports:
        - name: http1
          containerPort: 8080
        resources:
          limits:
            cpu: '1'
            memory: 512Mi
        startupProbe:
          httpGet:
            path: /health
            port: 8080
        livenessProbe:
          httpGet:
            path: /live
            port: 8080
        readinessProbe:
          httpGet:
            path: /ready
            port: 8080
```

### Key Configuration Options

| Option | Value | Description |
|--------|-------|-------------|
| **minScale** | 0 | Scale to zero when idle |
| **maxScale** | 10 | Maximum instances |
| **concurrency** | 80 | Requests per instance |
| **memory** | 512Mi | Container memory |
| **cpu** | 1 | CPU allocation |
| **timeout** | 300s | Request timeout |
| **execution-environment** | gen2 | Cloud Run generation |

### Updating Configuration

1. **Edit the YAML file:**
   ```bash
   vim cloudrun-service.yaml
   ```

2. **Replace placeholders:**
   ```bash
   sed -i.bak "s/PROJECT_ID/$GCP_PROJECT_ID/g" cloudrun-service.yaml
   sed -i.bak "s/PROJECT_NUMBER/$GCP_PROJECT_NUMBER/g" cloudrun-service.yaml
   ```

3. **Apply changes:**
   ```bash
   gcloud run services replace cloudrun-service.yaml --region=us-central1
   ```

Or use the modern deployment script which handles this automatically.

## 🏥 Health Checks

The service includes three health check endpoints:

- **`/health`** - Basic health check (startup probe)
- **`/ready`** - Readiness check (readiness probe)
- **`/live`** - Liveness check (liveness probe)

These are automatically configured in the service YAML:

```yaml
startupProbe:
  httpGet:
    path: /health
    port: 8080
  initialDelaySeconds: 0
  timeoutSeconds: 3
  periodSeconds: 3
  failureThreshold: 3
```

## 🔄 Deployment Workflow

### Modern Deployment Flow

```
1. Build Docker Image
   ↓
2. Push to Container Registry
   ↓
3. Prepare Service YAML (replace placeholders)
   ↓
4. Deploy via Declarative Configuration
   ↓
5. Verify Health Checks
   ↓
6. Report Status
```

### Rollback Strategy

Cloud Run automatically maintains previous revisions. To rollback:

```bash
# List revisions
gcloud run revisions list --service=meowacc-frontend --region=us-central1

# Rollback to specific revision
gcloud run services update-traffic meowacc-frontend \
  --to-revisions=REVISION_NAME=100 \
  --region=us-central1
```

Or edit the service YAML to point to a previous image and redeploy.

## 🎯 Benefits of Modern Strategy

### 1. **Version Control**
- Service configuration in YAML
- Changes tracked in Git
- Easy to review and audit

### 2. **Reproducibility**
- Same configuration across environments
- No manual configuration drift
- Infrastructure as Code

### 3. **Better Health Monitoring**
- Startup probes prevent premature routing
- Liveness probes detect crashes
- Readiness probes handle slow startups

### 4. **Improved Security**
- Secrets in Secret Manager
- No secrets in build logs
- Fine-grained access control

### 5. **Easier Maintenance**
- Single source of truth
- Clear configuration structure
- Simplified updates

## 📊 Monitoring

### View Service Status

```bash
gcloud run services describe meowacc-frontend --region=us-central1
```

### View Logs

```bash
gcloud run services logs read meowacc-frontend --region=us-central1 --limit=50
```

### Monitor Metrics

Visit the Cloud Console:
- Cloud Run → Services → meowacc-frontend
- View metrics: requests, latency, errors, instances

## 🔧 Troubleshooting

### Deployment Fails

1. **Check build logs:**
   ```bash
   gcloud builds list --limit=5
   gcloud builds log BUILD_ID
   ```

2. **Verify service YAML:**
   ```bash
   gcloud run services describe meowacc-frontend \
     --region=us-central1 \
     --format=yaml > current-config.yaml
   ```

3. **Check health endpoints:**
   ```bash
   SERVICE_URL=$(gcloud run services describe meowacc-frontend \
     --region=us-central1 \
     --format='value(status.url)')
   curl $SERVICE_URL/health
   ```

### Health Checks Failing

1. **Verify endpoints exist:**
   - Check nginx.conf for `/health`, `/ready`, `/live`

2. **Check container logs:**
   ```bash
   gcloud run services logs read meowacc-frontend \
     --region=us-central1 \
     --limit=100
   ```

3. **Test locally:**
   ```bash
   docker build -t test .
   docker run -p 8080:8080 test
   curl localhost:8080/health
   ```

### Permission Errors

Ensure service account has required permissions:

```bash
PROJECT_NUMBER=$(gcloud projects describe $GCP_PROJECT_ID --format='value(projectNumber)')
SERVICE_ACCOUNT="${PROJECT_NUMBER}-compute@developer.gserviceaccount.com"

gcloud projects add-iam-policy-binding $GCP_PROJECT_ID \
  --member="serviceAccount:${SERVICE_ACCOUNT}" \
  --role="roles/secretmanager.secretAccessor"
```

## 🚀 Migration from Legacy Deployment

To migrate from the legacy deployment:

1. **Export current configuration:**
   ```bash
   gcloud run services describe meowacc-frontend \
     --region=us-central1 \
     --format=yaml > exported-config.yaml
   ```

2. **Compare with template:**
   - Review differences
   - Update `cloudrun-service.yaml` as needed

3. **Test deployment:**
   ```bash
   ./deploy-modern.sh
   ```

4. **Verify everything works:**
   - Check service URL
   - Test health endpoints
   - Monitor logs

## 📚 Additional Resources

- [Cloud Run Service YAML Reference](https://cloud.google.com/run/docs/reference/yaml/v1)
- [Secret Manager Documentation](https://cloud.google.com/secret-manager/docs)
- [Cloud Run Best Practices](https://cloud.google.com/run/docs/tips)
- [Knative Serving API](https://knative.dev/docs/serving/spec/knative-api-specification-1.0/)

## ✅ Checklist

Before deploying to production:

- [ ] Review service YAML configuration
- [ ] Set up secrets in Secret Manager
- [ ] Verify health check endpoints work
- [ ] Test deployment in staging
- [ ] Configure custom domain (if needed)
- [ ] Set up monitoring and alerts
- [ ] Review resource allocation
- [ ] Test rollback procedure
- [ ] Document any custom configurations

