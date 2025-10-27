#!/bin/bash

# SkillSync Cloud Run Deployment Script
# This script deploys both backend and frontend to Google Cloud Run

set -e

# Colors for output
RED='\033[0:31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}Starting SkillSync Deployment${NC}"

# Check if gcloud is installed
if ! command -v gcloud &> /dev/null; then
    echo -e "${RED}Error: gcloud CLI is not installed${NC}"
    echo "Please install it from: https://cloud.google.com/sdk/docs/install"
    exit 1
fi

# Get project ID
PROJECT_ID=$(gcloud config get-value project)
if [ -z "$PROJECT_ID" ]; then
    echo -e "${RED}Error: No project selected${NC}"
    echo "Run: gcloud config set project YOUR_PROJECT_ID"
    exit 1
fi

echo -e "${YELLOW}Using project: $PROJECT_ID${NC}"

# Set region
REGION="europe-west1"

# Deploy Backend
echo -e "${GREEN}Deploying Backend...${NC}"

gcloud builds submit --tag gcr.io/$PROJECT_ID/skillsync-backend -f Dockerfile.backend

gcloud run deploy skillsync-backend \
  --image gcr.io/$PROJECT_ID/skillsync-backend \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10 \
  --set-env-vars "NODE_ENV=production" \
  --set-secrets "DATABASE_URL=DATABASE_URL:latest,JWT_SECRET=JWT_SECRET:latest,JWT_REFRESH_SECRET=JWT_REFRESH_SECRET:latest,GOOGLE_CLIENT_ID=GOOGLE_CLIENT_ID:latest,GOOGLE_CLIENT_SECRET=GOOGLE_CLIENT_SECRET:latest"

BACKEND_URL=$(gcloud run services describe skillsync-backend --region=$REGION --format='value(status.url)')
echo -e "${GREEN}Backend deployed at: $BACKEND_URL${NC}"

# Deploy Frontend
echo -e "${GREEN}Deploying Frontend...${NC}"

gcloud builds submit --tag gcr.io/$PROJECT_ID/skillsync-frontend -f Dockerfile.frontend

gcloud run deploy skillsync-frontend \
  --image gcr.io/$PROJECT_ID/skillsync-frontend \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated \
  --memory 256Mi \
  --cpu 1 \
  --max-instances 10

FRONTEND_URL=$(gcloud run services describe skillsync-frontend --region=$REGION --format='value(status.url)')
echo -e "${GREEN}Frontend deployed at: $FRONTEND_URL${NC}"

# Summary
echo ""
echo -e "${GREEN}=== Deployment Complete ===${NC}"
echo -e "Backend URL:  ${YELLOW}$BACKEND_URL${NC}"
echo -e "Frontend URL: ${YELLOW}$FRONTEND_URL${NC}"
echo ""
echo -e "${YELLOW}Next Steps:${NC}"
echo "1. Update your Google OAuth callback URL to: $BACKEND_URL/api/auth/google/callback"
echo "2. Set FRONTEND_URL environment variable in backend to: $FRONTEND_URL"
echo "3. Test the application at: $FRONTEND_URL"
echo ""
echo -e "${GREEN}Deployment successful!${NC}"
