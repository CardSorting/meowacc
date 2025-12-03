# Quick Start - Cloud Run Migration

## 🚀 One-Command Migration

```bash
export GCP_PROJECT_ID=your-project-id
export GEMINI_API_KEY=your-api-key
./migrate-cloudrun.sh
```

That's it! The script handles everything.

## 📋 Prerequisites

1. **Google Cloud SDK** installed
2. **Authenticated:** `gcloud auth login`
3. **Project set:** `gcloud config set project YOUR_PROJECT_ID`
4. **Billing enabled** on your GCP project

## ✅ What Happens Automatically

1. ✅ Validates prerequisites
2. ✅ Enables required APIs
3. ✅ Builds optimized Docker image
4. ✅ Deploys with best practices config
5. ✅ Verifies health endpoints
6. ✅ Shows service information

## 📊 After Migration

Your service will have:

- ✅ Gen2 execution environment
- ✅ CPU boost (faster cold starts)
- ✅ CPU throttling (cost savings)
- ✅ Comprehensive health checks
- ✅ Scale to zero (free when idle)
- ✅ Optimized resources

## 🔍 Verify Migration

```bash
# Get service URL
SERVICE_URL=$(gcloud run services describe meowacc-frontend \
  --region=us-central1 \
  --format='value(status.url)')

# Test health endpoints
curl $SERVICE_URL/health
curl $SERVICE_URL/ready
curl $SERVICE_URL/live
```

## 📚 Need More Details?

- **Complete Guide:** `MIGRATION_GUIDE.md`
- **Best Practices:** `BEST_PRACTICES.md`
- **Summary:** `MIGRATION_COMPLETE.md`

## 🆘 Troubleshooting

### Migration Fails

```bash
# Check authentication
gcloud auth list

# Check project
gcloud config get-value project

# Check APIs
gcloud services list --enabled
```

### Service Not Starting

```bash
# View logs
gcloud run services logs read meowacc-frontend \
  --region=us-central1 --limit=50

# Check service status
gcloud run services describe meowacc-frontend \
  --region=us-central1
```

---

**Ready?** Run `./migrate-cloudrun.sh` now! 🚀

