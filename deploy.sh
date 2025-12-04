#!/bin/bash

# Deployment script for Meowacc Frontend to Cloud Run
# Industry best practices for Cloud Run deployments

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Deploying Meowacc Frontend to Cloud Run${NC}"
echo -e "${CYAN}Using industry best practices for production deployments${NC}"
echo ""

# Check if required environment variables are set
if [ -z "$GCP_PROJECT_ID" ]; then
    echo -e "${RED}❌ Error: GCP_PROJECT_ID environment variable is not set${NC}"
    exit 1
fi

# Set defaults optimized for Cloud Run
REGION=${REGION:-us-central1}
SERVICE_NAME=${SERVICE_NAME:-meowacc-frontend}
MEMORY=${MEMORY:-512Mi}
CPU=${CPU:-1}
TIMEOUT=${TIMEOUT:-300s}
MIN_INSTANCES=${MIN_INSTANCES:-0}
MAX_INSTANCES=${MAX_INSTANCES:-10}
CONCURRENCY=${CONCURRENCY:-80}
ARCHIVE_API_URL=${ARCHIVE_API_URL:-https://api.meowacc.com/v1/archive}

echo -e "${BLUE}📋 Deployment Configuration:${NC}"
echo -e "  Project: ${GREEN}$GCP_PROJECT_ID${NC}"
echo -e "  Service: ${GREEN}$SERVICE_NAME${NC}"
echo -e "  Region: ${GREEN}$REGION${NC}"
echo -e "  Memory: ${GREEN}$MEMORY${NC}"
echo -e "  CPU: ${GREEN}$CPU${NC}"
echo -e "  Timeout: ${GREEN}$TIMEOUT${NC}"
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
    fi
    # Try to get from GCP secrets if available
    if [ -z "$GEMINI_API_KEY" ] && [ ! -z "$GCP_PROJECT_ID" ]; then
        echo -e "${BLUE}   Fetching GEMINI_API_KEY from GCP secrets...${NC}"
        export GEMINI_API_KEY=$(gcloud secrets versions access latest --secret=GEMINI_API_KEY --project=$GCP_PROJECT_ID 2>/dev/null || echo "")
    fi
    # Try to get from ev. file as fallback
    if [ -z "$GEMINI_API_KEY" ] && [ -f "ev." ]; then
        export GEMINI_API_KEY=$(grep "^GEMINI_API_KEY=" ev. | cut -d '=' -f2- | tr -d '"' | tr -d "'" || echo "")
    fi
    if [ ! -z "$GEMINI_API_KEY" ]; then
        echo -e "${GREEN}✅ Found GEMINI_API_KEY${NC}"
    else
        echo -e "${RED}❌ Error: GEMINI_API_KEY is required for deployment${NC}"
        echo -e "${YELLOW}   Set it with: export GEMINI_API_KEY=your_api_key${NC}"
        echo -e "${YELLOW}   Or create .env.local with: GEMINI_API_KEY=your_api_key${NC}"
        echo -e "${YELLOW}   Or ensure it exists in GCP Secret Manager${NC}"
        exit 1
    fi
fi

# Check for Supabase environment variables
if [ -z "$VITE_SUPABASE_URL" ]; then
    if [ -f .env.local ]; then
        export VITE_SUPABASE_URL=$(grep "^VITE_SUPABASE_URL=" .env.local | cut -d '=' -f2- | tr -d '"' | tr -d "'" || echo "")
    fi
    # Try to get from GCP secrets if available
    if [ -z "$VITE_SUPABASE_URL" ] && [ ! -z "$GCP_PROJECT_ID" ]; then
        echo -e "${BLUE}   Fetching VITE_SUPABASE_URL from GCP secrets...${NC}"
        export VITE_SUPABASE_URL=$(gcloud secrets versions access latest --secret=supabase-url --project=$GCP_PROJECT_ID 2>/dev/null || echo "")
    fi
    # Try to get from ev. file as fallback
    if [ -z "$VITE_SUPABASE_URL" ] && [ -f "ev." ]; then
        export VITE_SUPABASE_URL=$(grep "^VITE_SUPABASE_URL=" ev. | cut -d '=' -f2- | tr -d '"' | tr -d "'" || echo "")
    fi
fi

if [ -z "$VITE_SUPABASE_ANON_KEY" ]; then
    if [ -f .env.local ]; then
        export VITE_SUPABASE_ANON_KEY=$(grep "^VITE_SUPABASE_ANON_KEY=" .env.local | cut -d '=' -f2- | tr -d '"' | tr -d "'" || echo "")
    fi
    # Try to get from GCP secrets if available
    if [ -z "$VITE_SUPABASE_ANON_KEY" ] && [ ! -z "$GCP_PROJECT_ID" ]; then
        echo -e "${BLUE}   Fetching VITE_SUPABASE_ANON_KEY from GCP secrets...${NC}"
        export VITE_SUPABASE_ANON_KEY=$(gcloud secrets versions access latest --secret=supabase-anon-key --project=$GCP_PROJECT_ID 2>/dev/null || echo "")
    fi
    # Try to get from ev. file as fallback
    if [ -z "$VITE_SUPABASE_ANON_KEY" ] && [ -f "ev." ]; then
        export VITE_SUPABASE_ANON_KEY=$(grep "^VITE_SUPABASE_ANON_KEY=" ev. | cut -d '=' -f2- | tr -d '"' | tr -d "'" || echo "")
    fi
    # Use default from documentation if not found
    if [ -z "$VITE_SUPABASE_ANON_KEY" ]; then
        export VITE_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5jZmVxYnB6YmZ2cG5uZ3BhcmdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2MzQyNDAsImV4cCI6MjA4MDIxMDI0MH0.4f5n5KZ0-UWhmicF2RFxO2ZwwsquG2h9YWycBUpjrPA"
        echo -e "${YELLOW}⚠️  Using default VITE_SUPABASE_ANON_KEY from documentation${NC}"
    fi
fi

# Verify required variables are set
if [ -z "$GEMINI_API_KEY" ]; then
    echo -e "${RED}❌ Error: GEMINI_API_KEY is empty, cannot proceed with build${NC}"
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

# Build with cache optimization and build args
echo -e "${GREEN}📦 Building Docker image with optimizations...${NC}"
echo -e "${BLUE}   GEMINI_API_KEY length: ${#GEMINI_API_KEY}${NC}"
echo -e "${BLUE}   VITE_SUPABASE_URL: ${VITE_SUPABASE_URL}${NC}"
echo -e "${BLUE}   VITE_SUPABASE_ANON_KEY: ${VITE_SUPABASE_ANON_KEY:0:20}...${NC}"
# Use explicit substitution format - Cloud Build requires KEY=VALUE format
gcloud builds submit \
  --config=cloudbuild.yaml \
  --region=$REGION \
  --substitutions=_GEMINI_API_KEY="${GEMINI_API_KEY}",_ARCHIVE_API_URL="${ARCHIVE_API_URL}",_TAG_NAME="latest",_VITE_SUPABASE_URL="${VITE_SUPABASE_URL}",_VITE_SUPABASE_ANON_KEY="${VITE_SUPABASE_ANON_KEY}" \
  --machine-type=e2-highcpu-8 \
  --timeout=20m

echo ""
echo -e "${GREEN}🚀 Deploying to Cloud Run with best practices...${NC}"

# Build the gcloud run deploy command with industry best practices
DEPLOY_CMD="gcloud run deploy $SERVICE_NAME \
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
  --set-env-vars VITE_ARCHIVE_API_URL=$ARCHIVE_API_URL \
  --execution-environment gen2"

# Add health check configuration if supported
if gcloud run services describe $SERVICE_NAME --region=$REGION --format='value(metadata.name)' &>/dev/null 2>&1; then
    echo -e "${YELLOW}ℹ️  Service exists, will update...${NC}"
else
    echo -e "${GREEN}ℹ️  Creating new service...${NC}"
fi

# Execute deployment
echo -e "${BLUE}Deploying...${NC}"
eval $DEPLOY_CMD

echo ""
echo -e "${GREEN}✅ Deployment complete!${NC}"
echo ""

# Get service URL
SERVICE_URL=$(gcloud run services describe $SERVICE_NAME --region $REGION --format 'value(status.url)')
echo -e "${GREEN}🌐 Service URL:${NC}"
echo -e "  ${CYAN}$SERVICE_URL${NC}"
echo ""

# Test health endpoint
echo -e "${BLUE}🏥 Testing health endpoint...${NC}"
if curl -sf "${SERVICE_URL}/health" > /dev/null; then
    echo -e "${GREEN}✅ Health check passed${NC}"
else
    echo -e "${YELLOW}⚠️  Health check failed (service may still be starting)${NC}"
fi

echo ""
echo -e "${YELLOW}📋 Next Steps:${NC}"
echo -e "1. Set up custom domain mapping:"
echo -e "   ${GREEN}./setup-domain.sh${NC}"
echo ""
echo -e "2. Monitor deployment:"
echo -e "   ${BLUE}gcloud run services describe $SERVICE_NAME --region=$REGION${NC}"
echo ""
echo -e "3. View logs:"
echo -e "   ${BLUE}gcloud run services logs read $SERVICE_NAME --region=$REGION --limit=50${NC}"
echo ""
echo -e "4. Test the service:"
echo -e "   ${CYAN}curl $SERVICE_URL/health${NC}"
echo ""

# Performance recommendations
echo -e "${CYAN}💡 Performance Recommendations:${NC}"
if [ "$MIN_INSTANCES" -eq "0" ]; then
    echo -e "  - Consider setting MIN_INSTANCES=1 for faster cold start times"
fi
if [ "$MEMORY" = "512Mi" ] && [ "$CPU" -eq "1" ]; then
    echo -e "  - Current resource allocation is good for most workloads"
fi
echo -e "  - Monitor metrics in Cloud Console for optimization opportunities"
echo ""
