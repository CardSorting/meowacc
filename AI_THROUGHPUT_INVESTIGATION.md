# AI Throughput Investigation & Resolution Plan

## Executive Summary

The AI handling system is experiencing hanging and throughput issues under high traffic. This document outlines the root causes and a comprehensive solution plan.

## Root Cause Analysis

### 1. **No Request Cancellation Mechanism**
**Problem:** When users click buttons multiple times (e.g., rapid clicks on "Analyze" or "Generate"), previous requests continue running in the background, consuming resources and API quota.

**Evidence:**
- `useImageGeneration.ts` has no AbortController implementation
- `gemini.ts` API calls have no cancellation support
- Button clicks in `Step2Analyze.tsx` and `Step3Generate.tsx` can trigger multiple simultaneous requests

**Impact:** High - Wastes API quota, causes hanging, creates race conditions

### 2. **No Request Queuing System**
**Problem:** Multiple simultaneous API requests are sent without any queuing mechanism. When traffic spikes, all requests hit the API at once.

**Evidence:**
- Direct API calls in `transformImage()` and `analyzeImageStream()` with no queue
- No priority system for different request types
- No concurrency limits

**Impact:** Critical - Causes API rate limit errors, request failures, system hangs

### 3. **No Rate Limiting/Throttling**
**Problem:** Client-side has no rate limiting. Users can spam API calls without restriction.

**Evidence:**
- No rate limiting in `gemini.ts`
- No throttling in `useImageGeneration.ts`
- Button states (`analyzing`, `loading`) prevent some duplicates but not all edge cases

**Impact:** High - Can exceed API quotas, cause 429 errors

### 4. **No Retry Logic with Exponential Backoff**
**Problem:** Failed requests immediately fail without retry. Network issues or temporary API problems cause permanent failures.

**Evidence:**
- Simple try/catch in `gemini.ts` with no retry
- Errors are immediately thrown to caller
- No handling for transient errors (429, 500, network timeouts)

**Impact:** Medium - Reduces reliability, wastes user time

### 5. **No Request Timeout Handling**
**Problem:** API calls can hang indefinitely if the API doesn't respond.

**Evidence:**
- No timeout configuration in `GoogleGenAI` client
- No timeout in `generateContent()` or `generateContentStream()` calls
- Long-running analysis with `thinkingBudget: 32768` can take minutes

**Impact:** High - Causes UI to hang, poor user experience

### 6. **Large Base64 Image Payloads**
**Problem:** Full-resolution images are sent as base64 strings without compression or resizing.

**Evidence:**
- `useFileUpload.ts` reads file as `readAsDataURL()` - no compression
- `cleanBase64Image()` only removes metadata header, doesn't compress
- Large images create large HTTP payloads, slow uploads

**Impact:** Medium - Increases request size, slower API responses, higher bandwidth costs

### 7. **No Request Deduplication**
**Problem:** Identical requests (same image + prompt) can be sent multiple times.

**Evidence:**
- No caching of request signatures
- No deduplication logic
- User can trigger same request multiple times

**Impact:** Low-Medium - Wastes API quota on duplicate work

### 8. **Single API Client Instance**
**Problem:** All requests share a single `GoogleGenAI` client instance, which may have connection limits.

**Evidence:**
- `const ai = new GoogleGenAI({ apiKey });` - single instance
- No connection pooling configuration
- Unknown if SDK handles connection limits internally

**Impact:** Low - May cause connection exhaustion under high load

### 9. **High Thinking Budget for Analysis**
**Problem:** Analysis requests use `thinkingBudget: 32768`, which can cause very long processing times.

**Evidence:**
- `analyzeImageStream()` uses `thinkingConfig: { thinkingBudget: 32768 }`
- This is a very high budget that can take minutes to process
- No timeout means it can hang indefinitely

**Impact:** Medium - Causes long wait times, perceived hanging

### 10. **No Request Priority System**
**Problem:** All requests are treated equally. User-initiated requests should have priority over background tasks.

**Evidence:**
- No priority queue implementation
- Archive uploads run in background but could interfere
- No distinction between critical and non-critical requests

**Impact:** Low - Can cause delays in user-facing operations

## API Rate Limit Research

Based on web search, Google Gemini API has rate limits that vary by:
- **Free tier:** ~15 requests per minute (RPM)
- **Paid tier:** Higher limits (varies by plan)
- **Quota limits:** Daily/monthly quotas apply

**Common Issues:**
- 429 Too Many Requests errors
- Quota exceeded errors
- Rate limit headers not always present

## Solution Plan: RabbitMQ with CloudAMQP Architecture

### New Architecture Overview

Instead of client-side queuing, we'll implement a server-side message queue system using RabbitMQ (CloudAMQP):

```
Client (Frontend)
    ↓ HTTP POST
Backend API (Express)
    ↓ Publish Job
RabbitMQ Queue (CloudAMQP)
    ↓ Consume Job
Worker Service (Cloud Run)
    ↓ Call Gemini API
Result Storage (Redis/Memory/DB)
    ↓ Poll/WebSocket
Client (Frontend)
```

**Benefits:**
- Server-side queue management (no client-side complexity)
- Horizontal scaling (multiple workers can process jobs)
- Message persistence (survives worker restarts)
- Priority queues for different request types
- Built-in retry and dead-letter queue support
- Better rate limiting control

### Phase 1: RabbitMQ Infrastructure Setup

#### 1.1 CloudAMQP Setup
- Create CloudAMQP account and instance
- Configure queues:
  - `ai.analyze` - Image analysis requests (high priority)
  - `ai.generate` - Image generation requests (high priority)
  - `ai.archive` - Archive uploads (low priority)
- Set up dead-letter queues for failed jobs
- Configure message TTL (time-to-live) for timeout handling

#### 1.2 Backend API Endpoints
- `POST /v1/ai/analyze` - Submit image analysis job
  - Accepts: image (base64), user ID, request ID
  - Returns: job ID, estimated wait time
- `POST /v1/ai/generate` - Submit image generation job
  - Accepts: image (base64), prompt, mode, config
  - Returns: job ID, estimated wait time
- `GET /v1/ai/jobs/:jobId` - Poll job status
  - Returns: status (pending, processing, completed, failed), result, error

#### 1.3 RabbitMQ Integration
- Install `amqplib` package
- Create RabbitMQ connection manager
- Implement job publisher service
- Add job status tracking (Redis or in-memory store)
- Implement job cancellation (remove from queue if pending)

#### 1.4 Worker Service
- Create separate Cloud Run service for workers
- Consume jobs from RabbitMQ queues
- Process jobs with concurrency limits (e.g., 2-3 concurrent)
- Call Gemini API with retry logic
- Store results in temporary storage
- Update job status
- Handle timeouts and errors gracefully

### Phase 2: Worker Service Implementation

#### 2.1 Worker Service Architecture
- Separate Cloud Run service for processing jobs
- Auto-scaling based on queue depth
- Health checks for worker availability
- Graceful shutdown handling

#### 2.2 Job Processing with Retry
- RabbitMQ automatic retry with exponential backoff
- Dead-letter queue for permanently failed jobs
- Max retry attempts: 3
- Retry delay: 1s, 2s, 4s
- Handle transient errors (429, 500, network timeouts)

#### 2.3 Image Compression
- Compress images in worker before sending to Gemini API
- Resize large images (max 2048px width/height)
- Use WebP format when possible
- Reduce base64 payload size by 50-70%

#### 2.4 Result Storage
- Use Redis for temporary result storage (TTL: 1 hour)
- Store job results with job ID as key
- Alternative: In-memory store with periodic cleanup
- Support for large result payloads (base64 images)

#### 2.5 Request Deduplication
- Generate request signatures (image hash + prompt hash)
- Check Redis cache before processing
- Return cached result for duplicate requests
- Cache TTL: 5 minutes

### Phase 3: Frontend Integration

#### 3.1 Update Frontend to Use Backend API
- Replace direct Gemini API calls with backend endpoints
- Update `useImageGeneration.ts` to call `/v1/ai/analyze` and `/v1/ai/generate`
- Implement job polling mechanism
- Add WebSocket support for real-time updates (optional)

#### 3.2 Job Status Polling
- Poll `/v1/ai/jobs/:jobId` every 2 seconds
- Show queue position and estimated wait time
- Display processing status to user
- Handle job cancellation

#### 3.3 Request Cancellation
- Cancel pending jobs via `DELETE /v1/ai/jobs/:jobId`
- Remove job from queue if not yet processing
- Update frontend to cancel previous requests when new ones start

### Phase 4: Performance Optimizations

#### 4.1 Optimize Thinking Budget
- Reduce `thinkingBudget` from 32768 to 8192 or 16384
- Test quality impact vs. speed improvement
- Make thinking budget configurable per mode

#### 4.2 Queue Priority System
- Use RabbitMQ priority queues
- High priority (10): User-initiated analyze/generate
- Medium priority (5): Retry attempts
- Low priority (1): Background archive uploads

#### 4.3 Worker Auto-Scaling
- Configure Cloud Run auto-scaling based on queue depth
- Min instances: 1
- Max instances: 10
- Scale up when queue depth > 5
- Scale down when queue depth = 0

### Phase 5: Monitoring & Observability

#### 5.1 RabbitMQ Monitoring
- Monitor queue depth via CloudAMQP dashboard
- Track message rates (publish/consume)
- Monitor dead-letter queue for failed jobs
- Alert on queue depth thresholds

#### 5.2 Application Metrics
- Track job count, success rate, average processing time
- Log rate limit errors from Gemini API
- Monitor worker instance count and utilization
- Track timeout occurrences

#### 5.3 User Feedback
- Show queue position when request is queued
- Display estimated wait time based on queue depth
- Show processing status in real-time
- Clear error messages for different failure types

## Implementation Priority

1. **P0 (Critical - Do First):**
   - CloudAMQP setup and queue configuration
   - Backend API endpoints for job submission
   - Worker service with basic job processing
   - Job status tracking and polling

2. **P1 (High - Do Next):**
   - Frontend integration with backend API
   - RabbitMQ retry and dead-letter queues
   - Image compression in worker
   - Request cancellation support

3. **P2 (Medium - Do Soon):**
   - Request deduplication with caching
   - Optimize thinking budget
   - Queue priority system
   - Worker auto-scaling

4. **P3 (Low - Nice to Have):**
   - WebSocket support for real-time updates
   - Advanced monitoring dashboard
   - Request metrics and analytics
   - Result caching optimization

## Expected Improvements

After implementing RabbitMQ architecture:
- **Eliminate hanging:** Queue-based system prevents API overload
- **Reduce API errors:** Worker concurrency limits prevent quota exhaustion
- **Improve reliability:** RabbitMQ retry and dead-letter queues handle failures
- **Better scalability:** Auto-scaling workers handle traffic spikes
- **Faster requests:** Image compression reduces payload size by 50-70%
- **Better UX:** Users see queue position and real-time status updates
- **Message persistence:** Jobs survive worker restarts and failures

## Testing Strategy

1. **Load Testing:**
   - Simulate 10+ simultaneous users
   - Rapid button clicking scenarios
   - Network failure scenarios

2. **Error Testing:**
   - API rate limit errors (429)
   - Network timeouts
   - API errors (500, 503)

3. **Performance Testing:**
   - Measure request latency before/after
   - Track API quota usage
   - Monitor queue depth under load

## Risk Assessment

**Low Risk:**
- Request cancellation (well-established pattern)
- Request timeout (standard practice)
- Image compression (reversible, quality testable)

**Medium Risk:**
- Request queue (needs careful testing for edge cases)
- Rate limiting (must not be too aggressive)
- Retry logic (must not retry non-retryable errors)

**Mitigation:**
- Implement feature flags for gradual rollout
- Monitor error rates closely after deployment
- Have rollback plan ready

## Technical Implementation Details

### CloudAMQP Configuration

1. **Create CloudAMQP Instance:**
   - Sign up at https://www.cloudamqp.com/
   - Create a new instance (Little Lemur plan for dev, higher for prod)
   - Note the AMQP URL from dashboard

2. **Queue Configuration:**
   ```javascript
   // Queues to create:
   - ai.analyze (priority: 10, durable: true, TTL: 300000ms)
   - ai.generate (priority: 10, durable: true, TTL: 300000ms)
   - ai.archive (priority: 1, durable: true, TTL: 600000ms)
   - ai.dlq (dead-letter queue for failed jobs)
   ```

3. **Environment Variables:**
   ```bash
   CLOUDAMQP_URL=amqps://user:pass@host/vhost
   REDIS_URL=redis://host:port (for result storage)
   GEMINI_API_KEY=your_key
   WORKER_CONCURRENCY=2
   ```

### Backend API Structure

```typescript
// New endpoints in meowacc backend
POST /v1/ai/analyze
  Body: { image: string, userId?: string }
  Response: { jobId: string, estimatedWait: number }

POST /v1/ai/generate
  Body: { image: string, prompt: string, mode: string, config: object }
  Response: { jobId: string, estimatedWait: number }

GET /v1/ai/jobs/:jobId
  Response: { status: string, result?: any, error?: string, queuePosition?: number }

DELETE /v1/ai/jobs/:jobId
  Response: { cancelled: boolean }
```

### Worker Service Structure

```typescript
// New Cloud Run service: meowacc-worker
- Consumes from RabbitMQ queues
- Processes jobs with concurrency limit
- Calls Gemini API
- Stores results in Redis
- Updates job status
- Handles errors and retries
```

## Next Steps

1. **Setup CloudAMQP:**
   - Create CloudAMQP account
   - Create instance and get AMQP URL
   - Configure queues via management UI or API

2. **Implement Backend API:**
   - Add RabbitMQ publisher to meowacc backend
   - Create job submission endpoints
   - Add job status tracking (Redis or in-memory)

3. **Create Worker Service:**
   - New Cloud Run service for workers
   - Implement RabbitMQ consumer
   - Add Gemini API integration
   - Deploy and configure auto-scaling

4. **Update Frontend:**
   - Replace direct API calls with backend endpoints
   - Implement job polling
   - Add queue position display

5. **Testing:**
   - Test with single worker
   - Test with multiple concurrent requests
   - Test worker auto-scaling
   - Load test with 50+ simultaneous users

6. **Deploy:**
   - Deploy backend API updates
   - Deploy worker service
   - Update frontend
   - Monitor queue depth and worker utilization

