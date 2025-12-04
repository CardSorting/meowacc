#!/bin/bash

# Improved Cloud Run Deployment Script
# Enhanced with better error handling, verification, and deployment strategy

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'

echo -e "${GREEN}🚀 Improved Cloud Run Deployment for Meowacc Frontend${NC}"
echo -e "${CYAN}Enhanced deployment strategy to ensure app loads correctly${NC}"
echo ""

# ============================================
# Configuration
# ============================================
REGION=${REGION:-us-central1}
SERVICE_NAME=${SERVICE_NAME:-meowacc-frontend}
MEMORY=${MEMORY:-512Mi}
CPU=${CPU:-1}
TIMEOUT=${TIMEOUT:-300}
MIN_INSTANCES=${MIN_INSTANCES:-0}
MAX_INSTANCES=${MAX_INSTANCES:-10}
CONCURRENCY=${CONCURRENCY:-80}
ARCHIVE_API_URL=${ARCHIVE_API_URL:-https://api.meowacc.com/v1/archive}

# ============================================
# Pre-flight Checks
# ============================================
echo -e "${BLUE}🔍 Pre-flight Checks${NC}"
echo ""

# Check GCP project
if [ -z "$GCP_PROJECT_ID" ]; then
    GCP_PROJECT_ID=$(gcloud config get-value project 2>/dev/null)
    if [ -z "$GCP_PROJECT_ID" ]; then
        echo -e "${RED}❌ Error: GCP_PROJECT_ID not set and cannot be determined${NC}"
        exit 1
    fi
    echo -e "${YELLOW}   Using project from gcloud config: $GCP_PROJECT_ID${NC}"
else
    echo -e "${GREEN}✅ Project ID: $GCP_PROJECT_ID${NC}"
fi

# Verify build works locally first
echo -e "${BLUE}📦 Step 1: Verifying local build...${NC}"
if ! npm run build > /tmp/build.log 2>&1; then
    echo -e "${RED}❌ Local build failed. Check /tmp/build.log for details${NC}"
    cat /tmp/build.log | tail -50
    exit 1
fi

# Verify build output
if [ ! -f "dist/index.html" ]; then
    echo -e "${RED}❌ Build output missing: dist/index.html${NC}"
    exit 1
fi

# Check for script tags in built HTML
if ! grep -q '<script' dist/index.html; then
    echo -e "${RED}❌ Warning: Built HTML missing script tags${NC}"
    echo -e "${YELLOW}   This may indicate a build configuration issue${NC}"
fi

echo -e "${GREEN}✅ Local build successful${NC}"
echo ""

# Check for required environment variables
if [ -f .env.local ]; then
    if [ -z "$GEMINI_API_KEY" ]; then
        export GEMINI_API_KEY=$(grep "^GEMINI_API_KEY=" .env.local | cut -d '=' -f2- | tr -d '"' | tr -d "'" || echo "")
    fi
    if [ -z "$VITE_SUPABASE_URL" ]; then
        export VITE_SUPABASE_URL=$(grep "^VITE_SUPABASE_URL=" .env.local | cut -d '=' -f2- | tr -d '"' | tr -d "'" || echo "")
    fi
    if [ -z "$VITE_SUPABASE_ANON_KEY" ]; then
        export VITE_SUPABASE_ANON_KEY=$(grep "^VITE_SUPABASE_ANON_KEY=" .env.local | cut -d '=' -f2- | tr -d '"' | tr -d "'" || echo "")
    fi
fi

# Verify required variables
if [ -z "$GEMINI_API_KEY" ]; then
    echo -e "${RED}❌ Error: GEMINI_API_KEY is required${NC}"
    exit 1
fi
if [ -z "$VITE_SUPABASE_URL" ]; then
    echo -e "${RED}❌ Error: VITE_SUPABASE_URL is required${NC}"
    exit 1
fi
if [ -z "$VITE_SUPABASE_ANON_KEY" ]; then
    echo -e "${RED}❌ Error: VITE_SUPABASE_ANON_KEY is required${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Found all required environment variables${NC}"

echo ""
echo -e "${BLUE}📋 Deployment Configuration:${NC}"
echo -e "  Project: ${GREEN}$GCP_PROJECT_ID${NC}"
echo -e "  Service: ${GREEN}$SERVICE_NAME${NC}"
echo -e "  Region: ${GREEN}$REGION${NC}"
echo ""

# ============================================
# Build Docker Image
# ============================================
echo -e "${GREEN}📦 Step 2: Building Docker image...${NC}"
echo -e "${BLUE}   GEMINI_API_KEY length: ${#GEMINI_API_KEY}${NC}"

BUILD_OUTPUT=$(gcloud builds submit \
  --config=cloudbuild.yaml \
  --region=$REGION \
  --substitutions=_GEMINI_API_KEY="${GEMINI_API_KEY}",_ARCHIVE_API_URL="${ARCHIVE_API_URL}",_TAG_NAME="latest",_VITE_SUPABASE_URL="${VITE_SUPABASE_URL}",_VITE_SUPABASE_ANON_KEY="${VITE_SUPABASE_ANON_KEY}" \
  --machine-type=e2-highcpu-8 \
  --timeout=20m 2>&1)

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Build failed${NC}"
    echo "$BUILD_OUTPUT" | tail -50
    exit 1
fi

echo -e "${GREEN}✅ Build completed successfully${NC}"
echo ""

# ============================================
# Deploy to Cloud Run
# ============================================
echo -e "${GREEN}🚀 Step 3: Deploying to Cloud Run...${NC}"

DEPLOY_OUTPUT=$(gcloud run deploy $SERVICE_NAME \
  --image gcr.io/$GCP_PROJECT_ID/$SERVICE_NAME:latest \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated \
  --memory $MEMORY \
  --cpu $CPU \
  --timeout $TIMEOUT \
  --min-instances $MIN_INSTANCES \
  --max-instances $MAX_INSTANCES \
  --concurrency $CONCURRENCY \
  --cpu-throttling \
  --cpu-boost \
  --port 8080 \
  --execution-environment gen2 \
  --quiet 2>&1)

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Deployment failed${NC}"
    echo "$DEPLOY_OUTPUT"
    exit 1
fi

echo -e "${GREEN}✅ Deployment completed${NC}"
echo ""

# ============================================
# Verify Deployment
# ============================================
echo -e "${GREEN}🔍 Step 4: Verifying deployment...${NC}"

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
    echo -e "${BLUE}⏳ Waiting for service to stabilize...${NC}"
    sleep 10
    
    # Test endpoints
    echo -e "${BLUE}🏥 Testing endpoints...${NC}"
    
    HEALTH_STATUS=$(curl -sf "${SERVICE_URL}/health" 2>&1 || echo "FAILED")
    if [ "$HEALTH_STATUS" = "healthy" ]; then
        echo -e "${GREEN}✅ /health endpoint: OK${NC}"
    else
        echo -e "${YELLOW}⚠️  /health endpoint: $HEALTH_STATUS${NC}"
    fi
    
    # Test if HTML loads
    HTML_CONTENT=$(curl -sf "${SERVICE_URL}/" 2>/dev/null || echo "")
    if [ ! -z "$HTML_CONTENT" ]; then
        if echo "$HTML_CONTENT" | grep -q '<div id="root">'; then
            echo -e "${GREEN}✅ HTML loaded: Root element found${NC}"
        else
            echo -e "${YELLOW}⚠️  HTML loaded but root element missing${NC}"
        fi
        
        if echo "$HTML_CONTENT" | grep -q '<script'; then
            SCRIPT_COUNT=$(echo "$HTML_CONTENT" | grep -c '<script' || echo "0")
            echo -e "${GREEN}✅ Script tags found: $SCRIPT_COUNT${NC}"
        else
            echo -e "${RED}❌ No script tags found in HTML${NC}"
        fi
    else
        echo -e "${YELLOW}⚠️  Could not fetch HTML${NC}"
    fi
fi

echo ""
echo -e "${GREEN}✅ Deployment verification complete!${NC}"
echo ""

# ============================================
# Next Steps
# ============================================
echo -e "${CYAN}📋 Next Steps:${NC}"
echo -e "1. Open your browser and visit:"
echo -e "   ${CYAN}$SERVICE_URL${NC}"
echo ""
echo -e "2. Check browser console for errors:"
echo -e "   ${BLUE}Press F12 → Console tab${NC}"
echo ""
echo -e "3. Monitor logs:"
echo -e "   ${BLUE}gcloud run services logs read $SERVICE_NAME --region=$REGION --limit=50${NC}"
echo ""
echo -e "4. View service details:"
echo -e "   ${BLUE}gcloud run services describe $SERVICE_NAME --region=$REGION${NC}"
echo ""

