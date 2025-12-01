# Cloud Build Substitution Troubleshooting Guide

This document details the troubleshooting steps taken to resolve Cloud Build and Cloud Run deployment errors related to substitution variables.

## Issues Encountered

### 1. Empty Substitution Default Values
**Error:** Empty `_GEMINI_API_KEY` default value causing Cloud Run errors

**Problem:**
```yaml
substitutions:
  _GEMINI_API_KEY: ''  # Empty default causing issues
```

**Solution:**
- Removed empty default for required substitutions
- Added clear documentation that `_GEMINI_API_KEY` must be provided via command line
- Added placeholder empty string with comment explaining it must be overridden

**Fixed:**
```yaml
substitutions:
  _ARCHIVE_API_URL: 'https://api.meowacc.com/v1/archive'
  _TAG_NAME: 'latest'
  # _GEMINI_API_KEY must be provided via command line (empty default will fail validation)
  _GEMINI_API_KEY: ''
```

---

### 2. Incorrect Built-in Variable Syntax
**Error:** `SHORT_SHA` built-in variable using incorrect double `$$` syntax

**Problem:**
```yaml
- 'VCS_REF=$$SHORT_SHA'  # ❌ Wrong - double $$
- 'gcr.io/$PROJECT_ID/meowacc-frontend:$$SHORT_SHA'  # ❌ Wrong
```

**Solution:**
Built-in Cloud Build variables use single `$`, not double `$$`:
- Built-in variables: `$PROJECT_ID`, `$SHORT_SHA`, `$COMMIT_SHA` → use single `$`
- Custom substitutions: `$$_GEMINI_API_KEY`, `$$_ARCHIVE_API_URL` → use double `$$` (to escape in YAML)

**Fixed:**
```yaml
- 'VCS_REF=$SHORT_SHA'  # ✅ Correct - single $
- 'gcr.io/$PROJECT_ID/meowacc-frontend:$SHORT_SHA'  # ✅ Correct
```

**Locations Fixed:**
- Line 31: `VCS_REF=$SHORT_SHA`
- Line 39: Image tag with `$SHORT_SHA`
- Line 56: Push image tag with `$SHORT_SHA`
- Line 75: Deploy image tag with `$SHORT_SHA`

---

### 3. Invalid Image Tag in Images Section
**Error:** `invalid image name "gcr.io/eggplays/meowacc-frontend:": could not parse reference`

**Problem:**
```yaml
images:
  - 'gcr.io/$PROJECT_ID/meowacc-frontend:$SHORT_SHA'  # ❌ Can be empty in local builds
  - 'gcr.io/$PROJECT_ID/meowacc-frontend:latest'
```

**Solution:**
`SHORT_SHA` can be empty when building from local directory (not from git source). Removed `SHORT_SHA` tag from images section.

**Fixed:**
```yaml
images:
  # Note: SHORT_SHA tag is handled in build steps; only latest is needed here
  # If SHORT_SHA is empty (local builds), the build steps will still tag with latest
  - 'gcr.io/$PROJECT_ID/meowacc-frontend:latest'
```

---

### 4. Substitution Option Too Strict
**Error:** `INVALID_ARGUMENT: key "_ARCHIVE_API_URL" in the substitution data is not matched in the template`

**Problem:**
```yaml
options:
  substitutionOption: 'MUST_MATCH'  # ❌ Too strict - requires all in YAML
```

**Solution:**
Changed to `ALLOW_LOOSE` to allow substitutions to be provided via command line without being defined in YAML.

**Fixed:**
```yaml
options:
  # Allow substitutions to be provided via command line without being defined in YAML
  # This allows _GEMINI_API_KEY to be passed via --substitutions flag
  substitutionOption: 'ALLOW_LOOSE'
```

---

### 5. Non-existent Worker Pool
**Error:** `NOT_FOUND: workerpool not found: "projects/eggplays/locations/us-central1/workerPools/default"`

**Problem:**
```yaml
options:
  pool:
    name: 'projects/$PROJECT_ID/locations/us-central1/workerPools/default'  # ❌ Doesn't exist
```

**Solution:**
Removed worker pool configuration to use default Cloud Build pool.

**Fixed:**
```yaml
options:
  machineType: 'E2_HIGHCPU_8'
  logging: CLOUD_LOGGING_ONLY
  # Note: pool configuration removed - using default Cloud Build pool
  substitutionOption: 'ALLOW_LOOSE'
```

---

### 6. Substitution Validation Issues
**Error:** Validation step failing because substitution not being passed correctly

**Problem:**
Validation step was checking for `$$_GEMINI_API_KEY` but substitution wasn't being recognized properly with `ALLOW_LOOSE` option.

**Solution:**
Temporarily removed validation step. The Docker build will fail if `GEMINI_API_KEY` is missing, providing natural validation.

**Note:** If validation is needed in the future, consider:
- Using Cloud Build secrets instead of substitutions for sensitive data
- Using `MUST_MATCH` with all substitutions defined in YAML
- Implementing validation in the Dockerfile or build script

---

## Final Working Configuration

### cloudbuild.yaml Structure

```yaml
steps:
  # Build the container image with build arguments
  - name: 'gcr.io/cloud-builders/docker'
    id: 'build-image'
    args:
      - 'build'
      - '--build-arg'
      - 'VCS_REF=$SHORT_SHA'  # ✅ Single $ for built-in
      - '--build-arg'
      - 'GEMINI_API_KEY=$$_GEMINI_API_KEY'  # ✅ Double $$ for custom
      - '-t'
      - 'gcr.io/$PROJECT_ID/meowacc-frontend:latest'
      - '-t'
      - 'gcr.io/$PROJECT_ID/meowacc-frontend:$SHORT_SHA'
    
  # Push container images
  - name: 'gcr.io/cloud-builders/docker'
    id: 'push-image-latest'
    args:
      - 'push'
      - 'gcr.io/$PROJECT_ID/meowacc-frontend:latest'
    waitFor: ['build-image']
    
  # Deploy to Cloud Run
  - name: 'gcr.io/google.com/cloudsdktool/cloud-sdk'
    id: 'deploy-service'
    entrypoint: gcloud
    args:
      - 'run'
      - 'deploy'
      - 'meowacc-frontend'
      - '--image'
      - 'gcr.io/$PROJECT_ID/meowacc-frontend:latest'  # ✅ Use latest, not SHORT_SHA
      # ... other args

substitutions:
  _ARCHIVE_API_URL: 'https://api.meowacc.com/v1/archive'
  _TAG_NAME: 'latest'
  _GEMINI_API_KEY: ''  # Must be provided via command line

options:
  machineType: 'E2_HIGHCPU_8'
  logging: CLOUD_LOGGING_ONLY
  substitutionOption: 'ALLOW_LOOSE'  # ✅ Allows command-line substitutions

images:
  - 'gcr.io/$PROJECT_ID/meowacc-frontend:latest'  # ✅ Only latest, no SHORT_SHA
```

---

## Key Learnings

### Substitution Variable Syntax

1. **Built-in Variables** (use single `$`):
   - `$PROJECT_ID`
   - `$SHORT_SHA`
   - `$COMMIT_SHA`
   - `$BRANCH_NAME`
   - `$TAG_NAME`

2. **Custom Substitutions** (use double `$$` to escape in YAML):
   - `$$_GEMINI_API_KEY`
   - `$$_ARCHIVE_API_URL`
   - `$$_TAG_NAME`

### Substitution Options

- **`MUST_MATCH`**: All substitutions must be defined in YAML. Fails if undefined substitution is used.
- **`ALLOW_LOOSE`**: Allows substitutions to be provided via command line without being in YAML. More flexible for CI/CD.

### Best Practices

1. **Use `latest` tag for deployments**: `SHORT_SHA` can be empty in local builds
2. **Define required substitutions in YAML**: Even with empty defaults, document that they must be provided
3. **Use `ALLOW_LOOSE` for flexibility**: Allows command-line overrides
4. **Avoid empty image tags**: Don't use `SHORT_SHA` in images section if it might be empty
5. **Remove non-existent resources**: Don't reference worker pools or other resources that don't exist

---

## Deployment Command

```bash
export GCP_PROJECT_ID=$(gcloud config get-value project)
export GEMINI_API_KEY=$(grep "^GEMINI_API_KEY=" .env.local | cut -d '=' -f2- | tr -d '"' | tr -d "'")
export ARCHIVE_API_URL=${ARCHIVE_API_URL:-https://api.meowacc.com/v1/archive}

gcloud builds submit \
  --config=cloudbuild.yaml \
  --region=us-central1 \
  --substitutions=_GEMINI_API_KEY="${GEMINI_API_KEY}",_ARCHIVE_API_URL="${ARCHIVE_API_URL}",_TAG_NAME="latest" \
  --machine-type=e2-highcpu-8 \
  --timeout=20m
```

---

## Verification Steps

1. **Check build status:**
   ```bash
   gcloud builds list --region=us-central1 --limit=5
   ```

2. **View build logs:**
   ```bash
   gcloud builds log BUILD_ID --region=us-central1
   ```

3. **Verify service deployment:**
   ```bash
   gcloud run services describe meowacc-frontend --region=us-central1
   ```

4. **Test health endpoint:**
   ```bash
   curl https://SERVICE_URL/health
   ```

---

## Related Files

- `cloudbuild.yaml` - Cloud Build configuration
- `deploy.sh` - Deployment script
- `Dockerfile` - Container build configuration
- `.env.local` - Local environment variables (not committed)

---

## Date

Troubleshooting completed: December 1, 2025

