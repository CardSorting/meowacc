# AI Throughput Issue - Quick Summary

## Problem Statement
AI handling is hanging under high traffic. System becomes unresponsive when multiple users or rapid requests occur.

## Solution: RabbitMQ with CloudAMQP

**Architecture Change:** Move from client-side direct API calls to server-side message queue system.

```
Frontend → Backend API → RabbitMQ → Worker Service → Gemini API
```

## Root Causes Identified

### 🔴 Critical Issues (P0)
1. **No Request Queue** - All requests hit API simultaneously
2. **No Concurrency Control** - Unlimited concurrent API calls
3. **No Timeout Handling** - Requests can hang indefinitely

### 🟠 High Priority Issues (P1)
4. **No Rate Limiting** - Client can spam API calls
5. **No Retry Logic** - Transient failures become permanent
6. **Large Image Payloads** - Full base64 images without compression

### 🟡 Medium Priority Issues (P2)
7. **No Request Deduplication** - Same request sent multiple times
8. **High Thinking Budget** - Analysis uses 32768 tokens (very slow)
9. **No Request Priority** - All requests treated equally

## Implementation Plan

### 1. Set Up CloudAMQP
- Create CloudAMQP account and instance
- Configure queues: `ai.analyze`, `ai.generate`, `ai.dlq`
- Get AMQP connection URL

### 2. Backend API Endpoints
- `POST /v1/ai/analyze` - Submit analysis job
- `POST /v1/ai/generate` - Submit generation job
- `GET /v1/ai/jobs/:jobId` - Poll job status
- `DELETE /v1/ai/jobs/:jobId` - Cancel job

### 3. Worker Service
- Separate Cloud Run service
- Consumes jobs from RabbitMQ
- Processes with concurrency limit (2-3)
- Calls Gemini API
- Stores results

### 4. Frontend Integration
- Replace direct API calls with backend endpoints
- Implement job polling (every 2 seconds)
- Show queue position and status
- Handle job cancellation

## Implementation Order

1. **Week 1: Infrastructure Setup**
   - ✅ CloudAMQP account and instance
   - ✅ RabbitMQ queue configuration
   - ✅ Backend API endpoints for job submission
   - ✅ Job status tracking service

2. **Week 2: Worker Service**
   - ✅ Create worker service
   - ✅ RabbitMQ consumer implementation
   - ✅ Gemini API integration
   - ✅ Result storage
   - ✅ Deploy to Cloud Run

3. **Week 3: Frontend Integration**
   - ✅ Update frontend to use backend API
   - ✅ Job polling implementation
   - ✅ Queue position display
   - ✅ Job cancellation

4. **Week 4: Optimization**
   - ✅ Image compression in worker
   - ✅ Reduce thinking budget (32768 → 16384)
   - ✅ Request deduplication
   - ✅ Worker auto-scaling configuration

## Expected Results

- **Eliminate hanging:** Queue-based system prevents API overload
- **Reduce errors:** Worker concurrency limits prevent quota exhaustion
- **Improve reliability:** RabbitMQ retry and dead-letter queues
- **Better scalability:** Auto-scaling workers handle traffic spikes
- **Faster requests:** Image compression reduces payload by 50-70%
- **Better UX:** Real-time queue position and status updates
- **Message persistence:** Jobs survive worker restarts

## Metrics to Track

- Request success rate (target: >95%)
- Average request latency (target: <30s for image gen)
- Rate limit errors (target: <1%)
- Timeout occurrences (target: <5%)
- Queue depth (target: <5 pending)

## Next Steps

1. **Set up CloudAMQP:**
   - Create account at https://www.cloudamqp.com/
   - Create instance and get AMQP URL
   - Configure queues via management UI

2. **Implement Backend:**
   - Add RabbitMQ publisher to meowacc backend
   - Create job submission endpoints
   - Add job status tracking

3. **Create Worker:**
   - New Cloud Run service
   - RabbitMQ consumer
   - Gemini API integration
   - Deploy with auto-scaling

4. **Update Frontend:**
   - Replace direct API calls
   - Implement job polling
   - Add status display

5. **Test & Deploy:**
   - Test with single worker
   - Load test with multiple users
   - Monitor queue depth
   - Deploy to production

## Documentation

- **Implementation Guide:** `IMPLEMENTATION_GUIDE.md` ⭐ **Start here**
- **Full Investigation:** `AI_THROUGHPUT_INVESTIGATION.md`
- **Detailed Best Practices:** `BEST_PRACTICES_RABBITMQ.md`
- **Step-by-Step Setup:** `RABBITMQ_IMPLEMENTATION.md`

