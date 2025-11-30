#!/bin/bash

# Quick deployment script with Gemini API key

set -e

export GCP_PROJECT_ID=$(gcloud config get-value project)
export GEMINI_API_KEY=$(grep "^GEMINI_API_KEY=" .env.local | cut -d '=' -f2- | tr -d '"' | tr -d "'")
export ARCHIVE_API_URL=${ARCHIVE_API_URL:-https://api.meowacc.com/v1/archive}
export REGION=${REGION:-us-central1}
export SERVICE_NAME=${SERVICE_NAME:-meowacc-frontend}

echo "Building and deploying with Gemini API key..."

# Build the image with build args
gcloud builds submit \
  --tag gcr.io/$GCP_PROJECT_ID/$SERVICE_NAME:latest \
  --region=$REGION \
  --substitutions=_GEMINI_API_KEY="$GEMINI_API_KEY",_ARCHIVE_API_URL="$ARCHIVE_API_URL" \
  --config <(cat <<EOF
steps:
  - name: 'gcr.io/cloud-builders/docker'
    args:
      - 'build'
      - '--build-arg'
      - 'VITE_ARCHIVE_API_URL=$ARCHIVE_API_URL'
      - '--build-arg'
      - 'GEMINI_API_KEY=$GEMINI_API_KEY'
      - '-t'
      - 'gcr.io/$PROJECT_ID/$SERVICE_NAME:latest'
      - '.'
images:
  - 'gcr.io/$PROJECT_ID/$SERVICE_NAME:latest'
options:
  machineType: 'E2_HIGHCPU_8'
timeout: '1800s'
EOF
)

# Deploy to Cloud Run
gcloud run deploy $SERVICE_NAME \
  --image gcr.io/$GCP_PROJECT_ID/$SERVICE_NAME:latest \
  --region=$REGION \
  --platform=managed \
  --allow-unauthenticated

echo "Deployment complete!"

