# Edge Function Error Debugging Guide

## Issue
Frontend error: "Failed to submit job" when calling `/v1/ai/analyze` endpoint.

## Fix Applied

### Improved Error Handling
Updated `hooks/useImageGeneration.ts` to extract detailed error messages from backend responses:

**Before:**
```typescript
if (!response.ok) {
  throw new Error(`Failed to submit job: ${response.statusText}`);
}
```

**After:**
```typescript
if (!response.ok) {
  // Extract detailed error message from response body
  let errorMessage = `Failed to submit job: ${response.statusText}`;
  let errorCode: string | undefined;
  
  try {
    const errorData = await response.json();
    if (errorData.error) {
      errorMessage = errorData.error;
    }
    if (errorData.code) {
      errorCode = errorData.code;
    }
    if (errorData.message) {
      errorMessage = errorData.message;
    }
    
    // Log full error details for debugging
    console.error('Analysis job submission failed:', {
      status: response.status,
      statusText: response.statusText,
      code: errorCode,
      error: errorMessage,
      requestId: errorData.requestId,
      details: errorData.details,
    });
  } catch (parseError) {
    console.error('Failed to parse error response:', parseError);
  }
  
  const fullError = errorCode 
    ? `${errorMessage} (${errorCode})`
    : errorMessage;
  
  throw new Error(fullError);
}
```

## Common Error Codes

### 401 Unauthorized
**Error Code:** `UNAUTHORIZED` or `AUTH_ERROR`
**Cause:** Missing or invalid authentication token
**Solution:**
1. Check if user is logged in
2. Verify token is being sent in Authorization header
3. Check if token has expired (should auto-refresh)
4. Verify Supabase auth is configured correctly

### 400 Bad Request
**Error Code:** `MISSING_IMAGE`
**Cause:** Image not provided in request body
**Solution:**
1. Verify image is being sent in request
2. Check image compression/encoding
3. Verify request body format

### 503 Service Unavailable
**Error Code:** `QUEUE_UNAVAILABLE` or `AUTH_SERVICE_UNAVAILABLE`
**Cause:** Queue or Supabase service is down
**Solution:**
1. Check Supabase connection health
2. Verify queue service is running
3. Check backend logs for connection errors
4. Verify Supabase credentials are correct

### 500 Internal Server Error
**Error Code:** `INTERNAL_ERROR`
**Cause:** Backend processing error
**Solution:**
1. Check backend logs for detailed error
2. Verify Edge Functions are deployed
3. Check database connectivity
4. Verify GEMINI_API_KEY is set in Edge Functions

## Debugging Steps

### 1. Check Browser Console
After the fix, the console will show detailed error information:
```javascript
Analysis job submission failed: {
  status: 401,
  statusText: "Unauthorized",
  code: "UNAUTHORIZED",
  error: "Missing or invalid authorization header",
  requestId: "abc123...",
  details: {...}
}
```

### 2. Check Backend Logs
View Cloud Run logs:
```bash
gcloud logging read "resource.type=cloud_run_revision AND resource.labels.service_name=meowacc" --limit 50 --format json
```

Or check in Google Cloud Console:
- Go to Cloud Run → meowacc service → Logs

### 3. Verify Authentication
Test authentication endpoint:
```bash
curl -X POST https://api.meowacc.com/v1/ai/analyze \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"image": "base64..."}'
```

### 4. Check Queue Health
The backend checks queue health before processing. If queue is unavailable:
- Check Supabase connection
- Verify `job_queue` table exists
- Check database migrations are applied

### 5. Verify Edge Functions
Check if Edge Functions are deployed and configured:
- Go to Supabase Dashboard → Edge Functions
- Verify `process-analyze-job` is deployed
- Check Edge Function logs for errors
- Verify `GEMINI_API_KEY` is set in Edge Function secrets

### 6. Check Webhooks
Verify database webhooks are configured:
- Go to Supabase Dashboard → Database → Webhooks
- Verify webhook for `job_queue` table exists
- Check webhook is enabled
- Verify webhook URL points to correct Edge Function

## Backend Error Response Format

The backend returns structured error responses:
```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "requestId": "unique-request-id",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "details": { /* Additional details in development mode */ }
}
```

## Next Steps

1. **Test the fix:** Try submitting an image analysis job again
2. **Check console:** Look for detailed error messages in browser console
3. **Check logs:** Review backend logs for any errors
4. **Verify setup:** Ensure all services are configured correctly

## Related Files

- Frontend: `kawaii-meme-maker-2000/hooks/useImageGeneration.ts`
- Backend: `meowacc/src/index.ts` (line 885)
- Edge Function: `meowacc/supabase/functions/process-analyze-job/index.ts`
- Queue Service: `meowacc/src/services/queue.ts`
- Auth Service: `meowacc/src/services/auth.ts`

## Additional Resources

- [Supabase Edge Functions Docs](https://supabase.com/docs/guides/functions)
- [Webhook Setup Guide](../meowacc/supabase/WEBHOOK_SETUP.md)
- [Edge Functions Setup](../meowacc/EDGE_FUNCTIONS_MIGRATION.md)

