# MCP Investigation Results - Edge Function Error

## Investigation Summary

Using Supabase MCP tools, I investigated the backend edge function issue and found the **root cause**.

## Key Findings

### ✅ What's Working

1. **Edge Functions Deployed**
   - `process-analyze-job` - Version 2, Status: ACTIVE ✅
   - `process-generate-job` - Version 1, Status: ACTIVE ✅
   - `cleanup-expired-jobs` - Version 1, Status: ACTIVE ✅

2. **Database Tables Exist**
   - `job_queue` - Queue table with proper structure
   - `jobs` - Job status tracking table
   - `idempotency_keys` - Deduplication table
   - All tables have RLS enabled

3. **Webhook Triggers Configured**
   - `webhook_analyze_job_trigger` - Triggers on INSERT to `job_queue` where `queue_name = 'ai.analyze'`
   - `webhook_generate_job_trigger` - Triggers on INSERT to `job_queue` where `queue_name = 'ai.generate'`

### ❌ Root Cause Identified

**The backend health check is failing with 401 Unauthorized errors.**

From API logs, I can see **hundreds of 401 errors**:
```
GET | 401 | ... | /rest/v1/jobs?select=job_id&limit=1 | node
```

This is the backend's health check query (`SupabaseService.isHealthy()`) failing because:

1. **The Supabase client is not properly authenticated** with the service role key
2. **The health check query is being rejected** by Supabase's RLS (Row Level Security)
3. **This causes the queue to be marked as unavailable**, which then fails job submissions

### Evidence

1. **No Jobs Created**: Database queries show zero jobs in both `job_queue` and `jobs` tables
2. **Repeated 401 Errors**: API logs show continuous 401 errors from health checks
3. **Edge Function Logs Empty**: No edge function invocations because jobs never reach the queue

## The Problem Flow

```
1. Frontend calls /v1/ai/analyze
2. Backend checks queue health: SupabaseService.isHealthy()
3. Health check queries /rest/v1/jobs?select=job_id&limit=1
4. Query fails with 401 Unauthorized (RLS blocking or missing auth)
5. Queue marked as unavailable
6. Backend returns 503 "Job queue is temporarily unavailable"
7. Frontend shows "Failed to submit job"
```

## Solution

### Fix 1: Verify Supabase Service Role Key

The backend needs the `SUPABASE_SERVICE_ROLE_KEY` environment variable set correctly. This key bypasses RLS.

**Check:**
1. Verify `SUPABASE_SERVICE_ROLE_KEY` is set in Cloud Run secrets
2. Verify the key is correct (not the anon key)
3. Verify the Supabase client is using the service role key

### Fix 2: Fix Health Check Query

The health check should use the service role key, which bypasses RLS. If RLS is blocking the query, either:

**Option A**: Use service role key (recommended)
```typescript
// In SupabaseService.isHealthy()
const supabase = createClient(url, serviceRoleKey); // Use service role key
```

**Option B**: Adjust RLS policy to allow health checks
```sql
-- Allow service role to read jobs table
CREATE POLICY "service_role_read_jobs" ON jobs
  FOR SELECT
  TO service_role
  USING (true);
```

### Fix 3: Improve Error Handling

The improved frontend error handling (already done) will now show the actual error:
- `503 Service Unavailable` with code `QUEUE_UNAVAILABLE`
- This confirms the queue health check is failing

## Recommended Actions

### Immediate

1. **Check Cloud Run Environment Variables**
   ```bash
   gcloud run services describe meowacc --region=us-east1 --format="value(spec.template.spec.containers[0].env)"
   ```
   Verify `SUPABASE_SERVICE_ROLE_KEY` is set

2. **Test Supabase Connection**
   ```bash
   # Test from backend
   curl -X GET "https://ncfeqbpzbfvpnngpargs.supabase.co/rest/v1/jobs?select=job_id&limit=1" \
     -H "apikey: YOUR_SERVICE_ROLE_KEY" \
     -H "Authorization: Bearer YOUR_SERVICE_ROLE_KEY"
   ```

3. **Check Backend Logs**
   ```bash
   gcloud logging read "resource.type=cloud_run_revision AND resource.labels.service_name=meowacc" \
     --limit 50 \
     --format json | grep -i "supabase\|401\|unauthorized"
   ```

### Code Fixes Needed

1. **Verify SupabaseService initialization** uses service role key
2. **Check health check implementation** in `src/services/supabase.ts`
3. **Ensure service role key is passed** to Supabase client creation

## Files to Check

- `meowacc/src/services/supabase.ts` - Supabase client initialization
- `meowacc/src/services/queue.ts` - Queue health check
- `meowacc/src/index.ts` - Health check usage in `/v1/ai/analyze` endpoint

## Next Steps

1. ✅ Frontend error handling improved (done)
2. ⏳ Fix Supabase service role key configuration
3. ⏳ Fix health check to use service role key
4. ⏳ Test job submission end-to-end
5. ⏳ Verify edge functions are triggered

## MCP Investigation Details

**Project**: `ncfeqbpzbfvpnngpargs` (meowacc)
**Status**: ACTIVE_HEALTHY
**Region**: us-east-2
**Database**: PostgreSQL 17.6.1

**Edge Functions**:
- All deployed and active
- Code looks correct
- No recent invocations (because jobs never reach queue)

**Database**:
- All tables exist
- Webhook triggers configured
- No jobs in queue (confirms submission failing)

**Logs**:
- API logs show 401 errors from health checks
- Edge function logs empty (no invocations)
- No job creation attempts visible

