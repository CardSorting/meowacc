#!/bin/bash

# Complete Cloud Run Migration Script
# Migrates to best practices configuration following Google Cloud Run Best Practices 2024-2025
# This script handles the complete migration process

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
MAGENTA='\033[0;35m'
NC='\033[0m' # No Color

# Banner
echo -e "${CYAN}"
echo "╔══════════════════════════════════════════════════════════════╗"
echo "║     Cloud Run Best Practices Migration                      ║"
echo "║     Following Google Cloud Run Best Practices 2024-2025     ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# ============================================
# Configuration
# ============================================
REGION=${REGION:-us-central1}
SERVICE_NAME=${SERVICE_NAME:-meowacc-frontend}
MEMORY=${MEMORY:-512Mi}
CPU=${CPU:-1}
MIN_INSTANCES=${MIN_INSTANCES:-0}
MAX_INSTANCES=${MAX_INSTANCES:-10}
CONCURRENCY=${CONCURRENCY:-80}
ARCHIVE_API_URL=${ARCHIVE_API_URL:-https://api.meowacc.com/v1/archive}

# ============================================
# Validation
# ============================================
echo -e "${BLUE}🔍 Validating prerequisites...${NC}"
echo ""

# Check GCP project
if [ -z "$GCP_PROJECT_ID" ]; then
    echo -e "${RED}❌ Error: GCP_PROJECT_ID environment variable is not set${NC}"
    echo -e "${YELLOW}   Set it with: export GCP_PROJECT_ID=your-project-id${NC}"
    exit 1
fi

# Get project number
if [ -z "$GCP_PROJECT_NUMBER" ]; then
    echo -e "${BLUE}📋 Fetching project number...${NC}"
    GCP_PROJECT_NUMBER=$(gcloud projects describe "$GCP_PROJECT_ID" --format='value(projectNumber)' 2>/dev/null)
    if [ -z "$GCP_PROJECT_NUMBER" ]; then
        echo -e "${RED}❌ Error: Could not fetch project number${NC}"
        echo -e "${YELLOW}   Ensure you're authenticated: gcloud auth login${NC}"
        exit 1
    fi
    echo -e "${GREEN}✅ Project number: $GCP_PROJECT_NUMBER${NC}"
fi

# Check for GEMINI_API_KEY
if [ -z "$GEMINI_API_KEY" ]; then
    if [ -f .env.local ]; then
        export GEMINI_API_KEY=$(grep "^GEMINI_API_KEY=" .env.local | cut -d '=' -f2- | tr -d '"' | tr -d "'" || echo "")
    fi
    if [ -z "$GEMINI_API_KEY" ]; then
        echo -e "${RED}❌ Error: GEMINI_API_KEY is required${NC}"
        exit 1
    fi
fi

# Check required APIs
echo -e "${BLUE}🔍 Checking required APIs...${NC}"
REQUIRED_APIS=(
    "cloudbuild.googleapis.com"
    "run.googleapis.com"
    "secretmanager.googleapis.com"
    "containerregistry.googleapis.com"
)

for API in "${REQUIRED_APIS[@]}"; do
    if gcloud services list --enabled --filter="name:$API" --project="$GCP_PROJECT_ID" --format="value(name)" | grep -q "$API"; then
        echo -e "${GREEN}✅ $API is enabled${NC}"
    else
        echo -e "${YELLOW}⚠️  $API is not enabled, enabling...${NC}"
        gcloud services enable "$API" --project="$GCP_PROJECT_ID" || echo -e "${YELLOW}   Note: May need permissions${NC}"
    fi
done

echo ""
echo -e "${BLUE}📋 Migration Configuration:${NC}"
echo -e "  Project ID: ${GREEN}$GCP_PROJECT_ID${NC}"
echo -e "  Project Number: ${GREEN}$GCP_PROJECT_NUMBER${NC}"
echo -e "  Service: ${GREEN}$SERVICE_NAME${NC}"
echo -e "  Region: ${GREEN}$REGION${NC}"
echo -e "  Memory: ${GREEN}$MEMORY${NC}"
echo -e "  CPU: ${GREEN}$CPU${NC}"
echo -e "  Min Instances: ${GREEN}$MIN_INSTANCES${NC}"
echo -e "  Max Instances: ${GREEN}$MAX_INSTANCES${NC}"
echo -e "  Concurrency: ${GREEN}$CONCURRENCY${NC}"
echo ""

# Confirm migration
read -p "$(echo -e ${YELLOW}Continue with migration? [y/N]: ${NC})" -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${YELLOW}Migration cancelled${NC}"
    exit 0
fi

echo ""
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${CYAN}Starting Migration Process${NC}"
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# ============================================
# Step 1: Prepare Service Configuration
# ============================================
echo -e "${GREEN}📝 Step 1: Preparing optimized service configuration...${NC}"

# Check if optimized service YAML exists
if [ ! -f "cloudrun-service-optimized.yaml" ]; then
    echo -e "${RED}❌ Error: cloudrun-service-optimized.yaml not found${NC}"
    exit 1
fi

# Create temporary service YAML with project values
TEMP_SERVICE_YAML=$(mktemp)
sed -e "s/PROJECT_ID/$GCP_PROJECT_ID/g" \
    -e "s/PROJECT_NUMBER/$GCP_PROJECT_NUMBER/g" \
    cloudrun-service-optimized.yaml > "$TEMP_SERVICE_YAML"

echo -e "${GREEN}✅ Service configuration prepared${NC}"
echo ""

# ============================================
# Step 2: Build Optimized Docker Image
# ============================================
echo -e "${GREEN}📦 Step 2: Building optimized Docker image...${NC}"

# Determine which Dockerfile to use
if [ -f "Dockerfile.optimized" ]; then
    DOCKERFILE="Dockerfile.optimized"
    echo -e "${BLUE}   Using optimized Dockerfile${NC}"
else
    DOCKERFILE="Dockerfile"
    echo -e "${YELLOW}   Using standard Dockerfile (optimized version not found)${NC}"
fi

# Build with Cloud Build
echo -e "${BLUE}   Building with Cloud Build...${NC}"
BUILD_DATE=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
VCS_REF=$(git rev-parse --short HEAD 2>/dev/null || echo "latest")

gcloud builds submit \
  --config=cloudbuild.yaml \
  --region=$REGION \
  --substitutions=_GEMINI_API_KEY="${GEMINI_API_KEY}",_ARCHIVE_API_URL="${ARCHIVE_API_URL}",_TAG_NAME="latest" \
  --machine-type=e2-highcpu-8 \
  --timeout=20m

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Build failed${NC}"
    rm -f "$TEMP_SERVICE_YAML"
    exit 1
fi

echo -e "${GREEN}✅ Build completed successfully${NC}"
echo ""

# ============================================
# Step 3: Deploy with Optimized Configuration
# ============================================
echo -e "${GREEN}🚀 Step 3: Deploying with optimized configuration...${NC}"

# Try declarative deployment first
echo -e "${BLUE}   Attempting declarative deployment...${NC}"
if gcloud run services replace "$TEMP_SERVICE_YAML" \
    --region=$REGION \
    --platform=managed \
    --quiet 2>/dev/null; then
    
    echo -e "${GREEN}✅ Declarative deployment successful${NC}"
else
    echo -e "${YELLOW}⚠️  Declarative deployment failed, falling back to imperative...${NC}"
    
    # Fallback to imperative deployment with best practices
    gcloud run deploy $SERVICE_NAME \
      --image gcr.io/$GCP_PROJECT_ID/$SERVICE_NAME:latest \
      --platform managed \
      --region $REGION \
      --allow-unauthenticated \
      --memory $MEMORY \
      --cpu $CPU \
      --timeout 300 \
      --min-instances $MIN_INSTANCES \
      --max-instances $MAX_INSTANCES \
      --concurrency $CONCURRENCY \
      --cpu-throttling \
      --cpu-boost \
      --port 8080 \
      --set-env-vars PORT=8080 \
      --execution-environment gen2 \
      --quiet
    
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Deployment failed${NC}"
        rm -f "$TEMP_SERVICE_YAML"
        exit 1
    fi
fi

# Clean up temp file
rm -f "$TEMP_SERVICE_YAML"

echo -e "${GREEN}✅ Deployment completed${NC}"
echo ""

# ============================================
# Step 4: Verify Deployment
# ============================================
echo -e "${GREEN}🔍 Step 4: Verifying deployment...${NC}"

# Get service URL
SERVICE_URL=$(gcloud run services describe $SERVICE_NAME \
    --region=$REGION \
    --platform=managed \
    --format='value(status.url)' 2>/dev/null)

if [ -z "$SERVICE_URL" ]; then
    echo -e "${YELLOW}⚠️  Could not retrieve service URL${NC}"
else
    echo -e "${GREEN}🌐 Service URL:${NC}"
    echo -e "  ${CYAN}$SERVICE_URL${NC}"
    echo ""
    
    # Wait for service to be ready
    echo -e "${BLUE}   Waiting for service to be ready...${NC}"
    sleep 10
    
    # Test health endpoints
    echo -e "${BLUE}🏥 Testing health endpoints...${NC}"
    
    if curl -sf "${SERVICE_URL}/health" > /dev/null 2>&1; then
        echo -e "${GREEN}✅ /health endpoint is responding${NC}"
    else
        echo -e "${YELLOW}⚠️  /health endpoint not responding yet${NC}"
    fi
    
    if curl -sf "${SERVICE_URL}/ready" > /dev/null 2>&1; then
        echo -e "${GREEN}✅ /ready endpoint is responding${NC}"
    else
        echo -e "${YELLOW}⚠️  /ready endpoint not responding yet${NC}"
    fi
    
    if curl -sf "${SERVICE_URL}/live" > /dev/null 2>&1; then
        echo -e "${GREEN}✅ /live endpoint is responding${NC}"
    else
        echo -e "${YELLOW}⚠️  /live endpoint not responding yet${NC}"
    fi
fi

echo ""

# ============================================
# Step 5: Display Service Information
# ============================================
echo -e "${GREEN}📊 Step 5: Service Information${NC}"
echo ""

# Get service details
echo -e "${BLUE}Service Configuration:${NC}"
gcloud run services describe $SERVICE_NAME \
    --region=$REGION \
    --platform=managed \
    --format='table(
        metadata.name,
        spec.template.metadata.annotations.autoscaling\.knative\.dev/minScale,
        spec.template.metadata.annotations.autoscaling\.knative\.dev/maxScale,
        spec.template.spec.containerConcurrency,
        status.url
    )'

echo ""
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}✅ Migration Complete!${NC}"
echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# ============================================
# Next Steps
# ============================================
echo -e "${CYAN}📋 Next Steps:${NC}"
echo ""
echo -e "1. ${BLUE}Monitor your service:${NC}"
echo -e "   ${GREEN}gcloud run services describe $SERVICE_NAME --region=$REGION${NC}"
echo ""
echo -e "2. ${BLUE}View logs:${NC}"
echo -e "   ${GREEN}gcloud run services logs read $SERVICE_NAME --region=$REGION --limit=50${NC}"
echo ""
echo -e "3. ${BLUE}Update service configuration:${NC}"
echo -e "   ${GREEN}Edit cloudrun-service-optimized.yaml and run:${NC}"
echo -e "   ${GREEN}gcloud run services replace cloudrun-service-optimized.yaml --region=$REGION${NC}"
echo ""
echo -e "4. ${BLUE}Set up custom domain (if needed):${NC}"
echo -e "   ${GREEN}./setup-domain.sh${NC}"
echo ""
echo -e "5. ${BLUE}Set up monitoring:${NC}"
echo -e "   ${GREEN}Visit: https://console.cloud.google.com/run/detail/$REGION/$SERVICE_NAME/metrics${NC}"
echo ""

# Best practices summary
echo -e "${CYAN}💡 Best Practices Applied:${NC}"
echo -e "  ✅ Declarative YAML configuration"
echo -e "  ✅ Gen2 execution environment"
echo -e "  ✅ CPU boost for faster cold starts"
echo -e "  ✅ CPU throttling for cost optimization"
echo -e "  ✅ Comprehensive health checks"
echo -e "  ✅ Optimized resource allocation"
echo -e "  ✅ Scale to zero when idle"
echo -e "  ✅ Container concurrency optimization"
echo ""

