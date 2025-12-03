#!/bin/bash

# Modern Cloud Run Deployment Script
# Uses declarative YAML configuration and best practices

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Modern Cloud Run Deployment for Meowacc Frontend${NC}"
echo -e "${CYAN}Using declarative configuration and best practices${NC}"
echo ""

# Check if required environment variables are set
if [ -z "$GCP_PROJECT_ID" ]; then
    echo -e "${RED}❌ Error: GCP_PROJECT_ID environment variable is not set${NC}"
    echo -e "${YELLOW}   Set it with: export GCP_PROJECT_ID=your-project-id${NC}"
    exit 1
fi

# Get project number if not set
if [ -z "$GCP_PROJECT_NUMBER" ]; then
    echo -e "${BLUE}📋 Fetching project number...${NC}"
    GCP_PROJECT_NUMBER=$(gcloud projects describe "$GCP_PROJECT_ID" --format='value(projectNumber)')
    if [ -z "$GCP_PROJECT_NUMBER" ]; then
        echo -e "${RED}❌ Error: Could not fetch project number${NC}"
        exit 1
    fi
    echo -e "${GREEN}✅ Project number: $GCP_PROJECT_NUMBER${NC}"
fi

# Set defaults
REGION=${REGION:-us-central1}
SERVICE_NAME=${SERVICE_NAME:-meowacc-frontend}
MEMORY=${MEMORY:-512Mi}
CPU=${CPU:-1}
TIMEOUT=${TIMEOUT:-300}
MIN_INSTANCES=${MIN_INSTANCES:-0}
MAX_INSTANCES=${MAX_INSTANCES:-10}
CONCURRENCY=${CONCURRENCY:-80}
ARCHIVE_API_URL=${ARCHIVE_API_URL:-https://api.meowacc.com/v1/archive}
SERVICE_YAML=${SERVICE_YAML:-cloudrun-service.yaml}

echo -e "${BLUE}📋 Deployment Configuration:${NC}"
echo -e "  Project ID: ${GREEN}$GCP_PROJECT_ID${NC}"
echo -e "  Project Number: ${GREEN}$GCP_PROJECT_NUMBER${NC}"
echo -e "  Service: ${GREEN}$SERVICE_NAME${NC}"
echo -e "  Region: ${GREEN}$REGION${NC}"
echo -e "  Memory: ${GREEN}$MEMORY${NC}"
echo -e "  CPU: ${GREEN}$CPU${NC}"
echo -e "  Timeout: ${GREEN}${TIMEOUT}s${NC}"
echo -e "  Min Instances: ${GREEN}$MIN_INSTANCES${NC}"
echo -e "  Max Instances: ${GREEN}$MAX_INSTANCES${NC}"
echo -e "  Concurrency: ${GREEN}$CONCURRENCY${NC}"
echo ""

# Check for GEMINI_API_KEY
if [ -z "$GEMINI_API_KEY" ]; then
    echo -e "${YELLOW}⚠️  Warning: GEMINI_API_KEY not set in environment${NC}"
    echo -e "${YELLOW}   Checking for .env.local file...${NC}"
    if [ -f .env.local ]; then
        export GEMINI_API_KEY=$(grep "^GEMINI_API_KEY=" .env.local | cut -d '=' -f2- | tr -d '"' | tr -d "'")
        if [ ! -z "$GEMINI_API_KEY" ]; then
            echo -e "${GREEN}✅ Found GEMINI_API_KEY in .env.local${NC}"
        else
            echo -e "${RED}❌ Error: GEMINI_API_KEY not found in .env.local${NC}"
            exit 1
        fi
    else
        echo -e "${RED}❌ Error: GEMINI_API_KEY is required for deployment${NC}"
        exit 1
    fi
fi

# Step 1: Build the Docker image
echo -e "${GREEN}📦 Step 1: Building Docker image...${NC}"
echo -e "${BLUE}   GEMINI_API_KEY length: ${#GEMINI_API_KEY}${NC}"

gcloud builds submit \
  --config=cloudbuild.yaml \
  --region=$REGION \
  --substitutions=_GEMINI_API_KEY="${GEMINI_API_KEY}",_ARCHIVE_API_URL="${ARCHIVE_API_URL}",_TAG_NAME="latest" \
  --machine-type=e2-highcpu-8 \
  --timeout=20m

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Build failed${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Build completed successfully${NC}"
echo ""

# Step 2: Generate service YAML from template
echo -e "${GREEN}📝 Step 2: Preparing service configuration...${NC}"

# Check if service YAML exists, if not create from template
if [ ! -f "$SERVICE_YAML" ]; then
    echo -e "${YELLOW}⚠️  Service YAML not found, generating from template...${NC}"
    if [ -f "cloudrun-service.template.yaml" ]; then
        sed -e "s/{{PROJECT_ID}}/$GCP_PROJECT_ID/g" \
            -e "s/{{PROJECT_NUMBER}}/$GCP_PROJECT_NUMBER/g" \
            cloudrun-service.template.yaml > "$SERVICE_YAML"
        echo -e "${GREEN}✅ Generated $SERVICE_YAML${NC}"
    else
        echo -e "${RED}❌ Error: Neither $SERVICE_YAML nor template file found${NC}"
        exit 1
    fi
fi

# Update service YAML with current project values
TEMP_YAML=$(mktemp)
sed -e "s/PROJECT_ID/$GCP_PROJECT_ID/g" \
    -e "s/PROJECT_NUMBER/$GCP_PROJECT_NUMBER/g" \
    "$SERVICE_YAML" > "$TEMP_YAML"

echo -e "${GREEN}✅ Service configuration prepared${NC}"
echo ""

# Step 3: Deploy using declarative configuration
echo -e "${GREEN}🚀 Step 3: Deploying to Cloud Run using declarative configuration...${NC}"

gcloud run services replace "$TEMP_YAML" \
  --region=$REGION \
  --platform=managed

DEPLOY_EXIT_CODE=$?

# Clean up temp file
rm -f "$TEMP_YAML"

if [ $DEPLOY_EXIT_CODE -ne 0 ]; then
    echo -e "${YELLOW}⚠️  Declarative deployment failed, falling back to imperative deployment...${NC}"
    
    # Fallback to imperative deployment
    gcloud run deploy $SERVICE_NAME \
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
      --set-env-vars PORT=8080 \
      --execution-environment gen2 \
      --quiet
    
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Deployment failed${NC}"
        exit 1
    fi
fi

echo -e "${GREEN}✅ Deployment completed successfully${NC}"
echo ""

# Step 4: Verify deployment
echo -e "${GREEN}🔍 Step 4: Verifying deployment...${NC}"

SERVICE_URL=$(gcloud run services describe $SERVICE_NAME --region $REGION --format 'value(status.url)' 2>/dev/null)

if [ -z "$SERVICE_URL" ]; then
    echo -e "${YELLOW}⚠️  Could not retrieve service URL${NC}"
else
    echo -e "${GREEN}🌐 Service URL:${NC}"
    echo -e "  ${CYAN}$SERVICE_URL${NC}"
    echo ""
    
    # Test health endpoint
    echo -e "${BLUE}🏥 Testing health endpoints...${NC}"
    
    # Wait a moment for service to be ready
    sleep 5
    
    if curl -sf "${SERVICE_URL}/health" > /dev/null 2>&1; then
        echo -e "${GREEN}✅ /health endpoint is responding${NC}"
    else
        echo -e "${YELLOW}⚠️  /health endpoint not responding yet (service may still be starting)${NC}"
    fi
    
    if curl -sf "${SERVICE_URL}/ready" > /dev/null 2>&1; then
        echo -e "${GREEN}✅ /ready endpoint is responding${NC}"
    else
        echo -e "${YELLOW}⚠️  /ready endpoint not responding yet${NC}"
    fi
fi

echo ""
echo -e "${GREEN}✅ Deployment verification complete!${NC}"
echo ""

# Step 5: Display next steps
echo -e "${CYAN}📋 Next Steps:${NC}"
echo -e "1. Monitor deployment:"
echo -e "   ${BLUE}gcloud run services describe $SERVICE_NAME --region=$REGION${NC}"
echo ""
echo -e "2. View logs:"
echo -e "   ${BLUE}gcloud run services logs read $SERVICE_NAME --region=$REGION --limit=50${NC}"
echo ""
echo -e "3. Update service configuration:"
echo -e "   ${BLUE}Edit cloudrun-service.yaml and run:${NC}"
echo -e "   ${BLUE}gcloud run services replace cloudrun-service.yaml --region=$REGION${NC}"
echo ""
echo -e "4. Set up custom domain (if needed):"
echo -e "   ${GREEN}./setup-domain.sh${NC}"
echo ""

# Performance recommendations
echo -e "${CYAN}💡 Performance Recommendations:${NC}"
if [ "$MIN_INSTANCES" -eq "0" ]; then
    echo -e "  - Consider setting MIN_INSTANCES=1 for faster cold start times"
fi
echo -e "  - Monitor metrics in Cloud Console for optimization opportunities"
echo -e "  - Review service YAML for additional configuration options"
echo ""

