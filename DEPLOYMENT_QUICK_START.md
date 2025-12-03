# Quick Start Guide - Modern Cloud Run Deployment

## 🚀 Fastest Path to Deployment

### 1. Set Environment Variables

```bash
export GCP_PROJECT_ID=your-project-id
export GEMINI_API_KEY=your-api-key
export ARCHIVE_API_URL=https://api.meowacc.com/v1/archive
```

### 2. Deploy

```bash
./deploy-modern.sh
```

That's it! The script handles everything automatically.

## 📋 Detailed Steps

### Step 1: Prerequisites Check

```bash
# Verify gcloud is installed and authenticated
gcloud auth list

# Verify project is set
gcloud config get-value project

# Enable required APIs (if not already enabled)
gcloud services enable cloudbuild.googleapis.com run.googleapis.com
```

### Step 2: Set Up Secrets (Optional but Recommended)

```bash
./manage-secrets.sh setup
```

Or set environment variable:
```bash
export GEMINI_API_KEY=your-api-key
```

### Step 3: Deploy

**Modern Declarative (Recommended):**
```bash
./deploy-modern.sh
```

**Or Legacy (Still Works):**
```bash
./deploy.sh
```

### Step 4: Verify

```bash
# Get service URL
SERVICE_URL=$(gcloud run services describe meowacc-frontend \
  --region=us-central1 \
  --format='value(status.url)')

# Test health endpoint
curl $SERVICE_URL/health

# Test ready endpoint
curl $SERVICE_URL/ready
```

## 🔧 Common Commands

### View Service Status
```bash
gcloud run services describe meowacc-frontend --region=us-central1
```

### View Logs
```bash
gcloud run services logs read meowacc-frontend --region=us-central1 --limit=50
```

### Update Service Configuration
```bash
# Edit cloudrun-service.yaml, then:
./deploy-modern.sh
```

### Rollback to Previous Revision
```bash
# List revisions
gcloud run revisions list --service=meowacc-frontend --region=us-central1

# Rollback
gcloud run services update-traffic meowacc-frontend \
  --to-revisions=PREVIOUS_REVISION=100 \
  --region=us-central1
```

## 🐛 Quick Troubleshooting

### Build Fails
```bash
# Check build logs
gcloud builds list --limit=5
gcloud builds log BUILD_ID
```

### Service Not Starting
```bash
# Check logs
gcloud run services logs read meowacc-frontend --region=us-central1

# Check service status
gcloud run services describe meowacc-frontend --region=us-central1
```

### Health Checks Failing
```bash
# Test locally
docker build -t test .
docker run -p 8080:8080 test
curl localhost:8080/health
```

## 📚 More Information

- Full guide: [DEPLOYMENT_MODERN.md](./DEPLOYMENT_MODERN.md)
- Strategy summary: [DEPLOYMENT_STRATEGY_SUMMARY.md](./DEPLOYMENT_STRATEGY_SUMMARY.md)
- Legacy guide: [DEPLOYMENT.md](./DEPLOYMENT.md)

## ✅ Checklist

- [ ] GCP project created and billing enabled
- [ ] Google Cloud SDK installed and authenticated
- [ ] Required APIs enabled
- [ ] Environment variables set
- [ ] Secrets configured (optional)
- [ ] Deployment successful
- [ ] Health endpoints responding
- [ ] Service URL accessible

