#!/bin/bash

# DNS Setup Helper Script for Cloud Run Domain Mapping
# This script helps you set up DNS for meowacc.com

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo -e "${CYAN}🌐 Cloud Run DNS Setup Helper${NC}"
echo -e "${CYAN}=============================${NC}"
echo ""

# Check if required environment variables are set
if [ -z "$GCP_PROJECT_ID" ]; then
    echo -e "${YELLOW}⚠️  GCP_PROJECT_ID not set, using current project...${NC}"
    GCP_PROJECT_ID=$(gcloud config get-value project 2>/dev/null || echo "")
    if [ -z "$GCP_PROJECT_ID" ]; then
        echo -e "${RED}❌ Error: GCP_PROJECT_ID environment variable is not set${NC}"
        echo -e "${YELLOW}Please set it: export GCP_PROJECT_ID=your-project-id${NC}"
        exit 1
    fi
fi

# Set defaults
REGION=${REGION:-us-central1}
SERVICE_NAME=${SERVICE_NAME:-meowacc-frontend}
DOMAIN=${DOMAIN:-meowacc.com}

echo -e "${BLUE}📋 Configuration:${NC}"
echo -e "  Project: ${GREEN}$GCP_PROJECT_ID${NC}"
echo -e "  Service: ${GREEN}$SERVICE_NAME${NC}"
echo -e "  Domain: ${GREEN}$DOMAIN${NC}"
echo -e "  Region: ${GREEN}$REGION${NC}"
echo ""

# Check if service exists
echo -e "${BLUE}Checking if service exists...${NC}"
if ! gcloud run services describe $SERVICE_NAME --region=$REGION --project=$GCP_PROJECT_ID --format='value(metadata.name)' &>/dev/null; then
    echo -e "${RED}❌ Error: Service '$SERVICE_NAME' not found in region '$REGION'${NC}"
    echo -e "${YELLOW}Please deploy the service first using ./deploy.sh${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Service found${NC}"
echo ""

# Check if domain is verified
echo -e "${BLUE}Checking domain verification status...${NC}"
echo -e "${YELLOW}Note: Domain must be verified before creating domain mapping${NC}"
echo ""

# Try to create domain mapping
echo -e "${BLUE}Attempting to create domain mapping...${NC}"
if gcloud beta run domain-mappings create \
  --service=$SERVICE_NAME \
  --domain=$DOMAIN \
  --region=$REGION \
  --project=$GCP_PROJECT_ID \
  2>&1 | tee /tmp/domain-mapping-output.log; then
    
    echo ""
    echo -e "${GREEN}✅ Domain mapping created successfully!${NC}"
    echo ""
    
    # Get DNS records
    echo -e "${CYAN}📝 DNS Records Required:${NC}"
    echo -e "${YELLOW}Add these records to your DNS provider:${NC}"
    echo ""
    
    gcloud beta run domain-mappings describe $DOMAIN \
      --region=$REGION \
      --project=$GCP_PROJECT_ID \
      --format='table(status.resourceRecords)' 2>/dev/null || \
    gcloud beta run domain-mappings describe $DOMAIN \
      --region=$REGION \
      --project=$GCP_PROJECT_ID \
      --format='value(status.resourceRecords)' | \
      sed 's/;/ /g' | \
      while read -r record; do
        if [ ! -z "$record" ]; then
          echo -e "${GREEN}$record${NC}"
        fi
      done
    
    echo ""
    echo -e "${CYAN}📋 Next Steps:${NC}"
    echo -e "1. Add the DNS records above to your DNS provider"
    echo -e "2. Wait for DNS propagation (15 minutes to 48 hours)"
    echo -e "3. Google Cloud will automatically provision an SSL certificate"
    echo -e "4. Check status with:"
    echo -e "   ${BLUE}gcloud beta run domain-mappings describe $DOMAIN --region=$REGION${NC}"
    echo ""
    echo -e "${GREEN}Check DNS propagation:${NC}"
    echo -e "  ${CYAN}dig $DOMAIN A${NC}"
    echo -e "  ${CYAN}dig $DOMAIN AAAA${NC}"
    echo -e "  ${CYAN}nslookup $DOMAIN${NC}"
    echo ""
    
else
    ERROR_OUTPUT=$(cat /tmp/domain-mapping-output.log 2>/dev/null || echo "")
    
    if echo "$ERROR_OUTPUT" | grep -q "does not appear to be verified"; then
        echo ""
        echo -e "${RED}❌ Domain not verified${NC}"
        echo ""
        echo -e "${YELLOW}📋 Domain Verification Required:${NC}"
        echo ""
        echo -e "Your domain needs to be verified before creating a domain mapping."
        echo ""
        echo -e "${CYAN}Option 1: Verify via Google Cloud Console (Recommended)${NC}"
        echo -e "1. Open: ${BLUE}https://console.cloud.google.com/run/domains?project=$GCP_PROJECT_ID${NC}"
        echo -e "2. Click 'VERIFY DOMAIN' or 'Add Mapping'"
        echo -e "3. Enter: ${GREEN}$DOMAIN${NC}"
        echo -e "4. Google will provide a TXT record"
        echo -e "5. Add the TXT record to your DNS provider"
        echo -e "6. Wait 5-15 minutes for verification"
        echo ""
        echo -e "${CYAN}Option 2: Verify via Google Search Console${NC}"
        echo -e "1. Go to: ${BLUE}https://search.google.com/search-console${NC}"
        echo -e "2. Click 'Add Property' → Select 'Domain'"
        echo -e "3. Enter: ${GREEN}$DOMAIN${NC}"
        echo -e "4. Choose verification method (DNS recommended)"
        echo -e "5. Add the TXT record to your DNS provider"
        echo ""
        echo -e "${YELLOW}Once verified, run this script again to create the domain mapping.${NC}"
        echo ""
        echo -e "${CYAN}To check verification status:${NC}"
        echo -e "  ${BLUE}gcloud beta run domain-mappings list --region=$REGION${NC}"
        echo ""
    else
        echo ""
        echo -e "${RED}❌ Error creating domain mapping${NC}"
        echo -e "${YELLOW}Error details:${NC}"
        echo "$ERROR_OUTPUT"
        echo ""
        echo -e "${CYAN}Common issues:${NC}"
        echo -e "1. Domain not verified (see above)"
        echo -e "2. Domain already mapped to another service"
        echo -e "3. Insufficient permissions"
        echo ""
    fi
fi

