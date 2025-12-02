# RabbitMQ Implementation Guide - Best Practices Applied

## Quick Start Checklist

- [ ] Set up CloudAMQP instance
- [ ] Configure queues with lazy mode and max length
- [ ] Implement idempotency keys
- [ ] Add distributed rate limiting
- [ ] Set up worker with proper prefetch
- [ ] Add circuit breaker
- [ ] Configure auto-scaling

---

## 1. Queue Configuration

### Required Queue Settings

```typescript
const queueConfig = {
  durable: true,
  arguments: {
    'x-queue-mode': 'lazy',           // Store on disk, not RAM
    'x-max-length': 10000,             // Prevent memory issues
    'x-message-ttl': 300000,           // 5 minutes timeout
    'x-max-priority': 10,              // Priority support
    'x-dead-letter-exchange': 'ai.dlx', // Failed jobs
  }
};

await channel.assertQueue('ai.analyze', queueConfig);
await channel.assertQueue('ai.generate', queueConfig);
await channel.assertQueue('ai.dlq', { durable: true });
```

**Why:**
- Lazy queues prevent RAM exhaustion with large backlogs
- Max length prevents unbounded growth
- TTL prevents stale jobs
- Dead-letter queue captures failed jobs

---

## 2. Idempotency & Deduplication

### Generate Idempotency Key

```typescript
import crypto from 'crypto';

function generateIdempotencyKey(image: string, prompt?: string): string {
  const content = prompt ? `${image}:${prompt}` : image;
  return crypto.createHash('sha256').update(content).digest('hex');
}
```

### Check Before Publishing

```typescript
async function publishJobWithDeduplication(
  queue: string,
  payload: any,
  priority: number
): Promise<string> {
  const idempotencyKey = generateIdempotencyKey(payload.image, payload.prompt);
  
  // Check Redis for existing job
  const existingJobId = await redis.get(`idempotency:${idempotencyKey}`);
  if (existingJobId) {
    const job = await jobStatus.get(existingJobId);
    if (job && job.status !== 'failed') {
      return existingJobId; // Return existing job
    }
  }

  // Create new job
  const jobId = uuidv4();
  await redis.setex(`idempotency:${idempotencyKey}`, 3600, jobId); // 1 hour TTL
  
  const message = {
    jobId,
    idempotencyKey,
    type: queue.replace('ai.', ''),
    payload,
    timestamp: new Date().toISOString(),
  };

  await publishToQueue(queue, message, priority);
  return jobId;
}
```

**Why:** Prevents duplicate processing of identical requests, saving API quota.

---

## 3. Distributed Rate Limiting

### Token Bucket Implementation

```typescript
class TokenBucket {
  private tokens: number;
  private lastRefill: number;
  
  constructor(
    private capacity: number,
    private refillRate: number // tokens per second
  ) {
    this.tokens = capacity;
    this.lastRefill = Date.now();
  }

  async waitForTokens(count: number = 1): Promise<void> {
    while (this.tokens < count) {
      const waitTime = ((count - this.tokens) / this.refillRate) * 1000;
      await new Promise(resolve => setTimeout(resolve, waitTime));
      this.refill();
    }
    this.tokens -= count;
  }

  private refill(): void {
    const now = Date.now();
    const elapsed = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.refillRate);
    this.lastRefill = now;
  }
}

// Usage: 15 requests capacity, 15 per minute = 0.25 tokens/sec
const rateLimiter = new TokenBucket(15, 15 / 60);
```

### Distributed Rate Limiting (Multi-Worker)

```typescript
import { Redis } from 'ioredis';

class DistributedRateLimiter {
  constructor(private redis: Redis) {}

  async acquire(
    resource: string,
    limit: number,
    windowMs: number
  ): Promise<{ acquired: boolean; waitTime?: number }> {
    const key = `ratelimit:${resource}`;
    const now = Date.now();
    
    // Remove old entries
    await this.redis.zremrangebyscore(key, 0, now - windowMs);
    
    // Count current
    const count = await this.redis.zcard(key);
    
    if (count >= limit) {
      const oldest = await this.redis.zrange(key, 0, 0, 'WITHSCORES');
      const resetAt = oldest.length > 0 
        ? parseInt(oldest[1]) + windowMs 
        : now + windowMs;
      return { acquired: false, waitTime: resetAt - now };
    }
    
    // Add current request
    await this.redis.zadd(key, now, `${now}-${Math.random()}`);
    await this.redis.expire(key, Math.ceil(windowMs / 1000));
    
    return { acquired: true };
  }
}

// Usage
const rateLimiter = new DistributedRateLimiter(redis);
const result = await rateLimiter.acquire('gemini:api', 15, 60000);
if (!result.acquired) {
  await new Promise(resolve => setTimeout(resolve, result.waitTime));
}
```

**Why:** Prevents exceeding Gemini API rate limits (15 req/min) across all workers.

---

## 4. Worker Configuration

### Optimal Prefetch & Concurrency

```typescript
const WORKER_CONCURRENCY = 2; // Process 2 jobs at once
const PREFETCH_COUNT = WORKER_CONCURRENCY; // Match prefetch to concurrency

await channel.prefetch(PREFETCH_COUNT);
```

**Why:** Prefetch should equal concurrency for fair distribution across workers.

### Message Processing with All Protections

```typescript
async function processMessage(msg: amqp.ConsumeMessage): Promise<void> {
  const message = JSON.parse(msg.content.toString());
  const { jobId, idempotencyKey } = message;

  try {
    // 1. Deduplication check
    if (idempotencyKey) {
      const exists = await redis.exists(`dedup:${idempotencyKey}`);
      if (exists) {
        console.log(`[${jobId}] Duplicate, skipping`);
        channel.ack(msg);
        return;
      }
      await redis.setex(`dedup:${idempotencyKey}`, 3600, '1');
    }

    // 2. Rate limiting
    const rateLimit = await rateLimiter.acquire('gemini:api', 15, 60000);
    if (!rateLimit.acquired) {
      await new Promise(resolve => setTimeout(resolve, rateLimit.waitTime));
      return processMessage(msg); // Retry
    }

    // 3. Process job
    await updateJobStatus(jobId, 'processing');
    await processJob(message);
    await updateJobStatus(jobId, 'completed', result);

    // 4. Acknowledge
    channel.ack(msg);
  } catch (error: any) {
    const retryCount = msg.properties.headers?.['x-retry-count'] || 0;
    
    if (retryCount < 3 && isRetryableError(error)) {
      channel.nack(msg, false, true); // Requeue
    } else {
      channel.nack(msg, false, false); // Dead-letter queue
    }
  }
}

function isRetryableError(error: any): boolean {
  return error.status === 429 || error.status === 503 || 
         error.code === 'ETIMEDOUT' || error.code === 'ECONNRESET';
}
```

---

## 5. Circuit Breaker

### Simple Circuit Breaker

```typescript
class CircuitBreaker {
  private failures = 0;
  private lastFailureTime = 0;
  private state: 'closed' | 'open' | 'half-open' = 'closed';
  
  constructor(
    private failureThreshold = 5,
    private timeout = 60000
  ) {}

  async execute<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === 'open') {
      if (Date.now() - this.lastFailureTime > this.timeout) {
        this.state = 'half-open';
      } else {
        throw new Error('Circuit breaker is open');
      }
    }

    try {
      const result = await fn();
      this.failures = 0;
      this.state = 'closed';
      return result;
    } catch (error) {
      this.failures++;
      this.lastFailureTime = Date.now();
      if (this.failures >= this.failureThreshold) {
        this.state = 'open';
      }
      throw error;
    }
  }
}

// Usage
const circuitBreaker = new CircuitBreaker();
await circuitBreaker.execute(() => callGeminiAPI(params));
```

**Why:** Stops processing when API is failing, preventing wasted resources.

---

## 6. Publisher Confirms

### Ensure Message Persistence

```typescript
await channel.confirmSelect(); // Enable confirms

const sent = channel.publish(
  '',
  queue,
  Buffer.from(JSON.stringify(message)),
  { persistent: true, priority }
);

if (!sent) {
  await new Promise(resolve => channel.once('drain', resolve));
}

// Wait for confirmation
await new Promise<void>((resolve, reject) => {
  channel.once('ack', () => resolve());
  channel.once('nack', () => reject(new Error('Not confirmed')));
});
```

**Why:** Ensures messages are persisted before acknowledging to client.

---

## 7. Complete Worker Implementation

```typescript
import amqp from 'amqplib';
import { Redis } from 'ioredis';
import { GoogleGenAI } from '@google/genai';

class OptimizedWorker {
  private channel: amqp.Channel;
  private rateLimiter: DistributedRateLimiter;
  private circuitBreaker: CircuitBreaker;
  private tokenBucket: TokenBucket;

  constructor(private redis: Redis, private gemini: GoogleGenAI) {
    this.rateLimiter = new DistributedRateLimiter(redis);
    this.circuitBreaker = new CircuitBreaker(5, 60000);
    this.tokenBucket = new TokenBucket(15, 15 / 60);
  }

  async start(): Promise<void> {
    const connection = await amqp.connect(AMQP_URL);
    this.channel = await connection.createChannel();
    
    // Set prefetch to match concurrency
    await this.channel.prefetch(2);

    await this.channel.consume('ai.analyze', (msg) => {
      if (msg) this.processMessage(msg).catch(console.error);
    });
  }

  private async processMessage(msg: amqp.ConsumeMessage): Promise<void> {
    const message = JSON.parse(msg.content.toString());
    const { jobId, idempotencyKey } = message;

    try {
      // 1. Deduplication
      if (idempotencyKey && await redis.exists(`dedup:${idempotencyKey}`)) {
        this.channel.ack(msg);
        return;
      }
      if (idempotencyKey) {
        await redis.setex(`dedup:${idempotencyKey}`, 3600, '1');
      }

      // 2. Rate limiting (distributed)
      const rateLimit = await this.rateLimiter.acquire('gemini:api', 15, 60000);
      if (!rateLimit.acquired) {
        await new Promise(r => setTimeout(r, rateLimit.waitTime));
        return this.processMessage(msg);
      }

      // 3. Token bucket (local burst)
      await this.tokenBucket.waitForTokens(1);

      // 4. Circuit breaker
      await this.circuitBreaker.execute(async () => {
        await updateJobStatus(jobId, 'processing');
        await this.processJob(message);
        await updateJobStatus(jobId, 'completed', result);
      });

      this.channel.ack(msg);
    } catch (error: any) {
      const retryCount = msg.properties.headers?.['x-retry-count'] || 0;
      if (retryCount < 3 && this.isRetryableError(error)) {
        this.channel.nack(msg, false, true);
      } else {
        this.channel.nack(msg, false, false);
      }
    }
  }

  private isRetryableError(error: any): boolean {
    return error.status === 429 || error.status === 503 ||
           error.code === 'ETIMEDOUT' || error.code === 'ECONNRESET';
  }
}
```

---

## 8. Backend API Integration

### Publish Job with All Protections

```typescript
// POST /v1/ai/analyze
app.post('/v1/ai/analyze', async (req, res, next) => {
  try {
    const { image } = req.body;
    
    // Generate idempotency key
    const idempotencyKey = generateIdempotencyKey(image);
    
    // Check for existing job
    const existingJobId = await redis.get(`idempotency:${idempotencyKey}`);
    if (existingJobId) {
      const job = await jobStatus.get(existingJobId);
      if (job && job.status !== 'failed') {
        return res.json({ jobId: existingJobId, status: job.status });
      }
    }

    // Publish with idempotency key
    const jobId = await rabbitMQ.publishJob(
      'ai.analyze',
      { image },
      10, // High priority
      idempotencyKey
    );

    await redis.setex(`idempotency:${idempotencyKey}`, 3600, jobId);
    const queueDepth = await rabbitMQ.getQueueDepth('ai.analyze');

    res.status(202).json({
      jobId,
      status: 'pending',
      estimatedWait: queueDepth * 30,
      queuePosition: queueDepth,
    });
  } catch (error) {
    next(error);
  }
});
```

---

## 9. Configuration Summary

### Environment Variables

```bash
# CloudAMQP
CLOUDAMQP_URL=amqps://user:pass@host/vhost

# Redis (for rate limiting & deduplication)
REDIS_URL=redis://host:port

# Gemini API
GEMINI_API_KEY=your_key

# Worker
WORKER_CONCURRENCY=2
BACKEND_API_URL=https://api.meowacc.com
```

### Recommended Settings

| Setting | Value | Why |
|---------|-------|-----|
| Prefetch | 2 | Match worker concurrency |
| Concurrency | 2 | Process 2 jobs concurrently |
| Rate Limit | 15/min | Gemini API limit |
| Token Bucket | 15 capacity, 0.25/sec | Allow bursts, maintain average |
| Queue Max Length | 10000 | Prevent memory issues |
| Queue Mode | lazy | Store on disk |
| Message TTL | 300000ms | 5 minutes timeout |
| Retry Count | 3 | Max retries before DLQ |
| Idempotency TTL | 3600s | 1 hour cache |

---

## 10. Monitoring

### Key Metrics to Track

```typescript
// Queue depth
const queueDepth = await channel.checkQueue('ai.analyze');

// Processing rate
const processed = await redis.incr('metrics:processed');
await redis.expire('metrics:processed', 60);

// Error rate
const errors = await redis.incr('metrics:errors');
const errorRate = errors / processed;

// Rate limit hits
const rateLimitHits = await redis.get('metrics:ratelimit:hits');
```

**Target Metrics:**
- Queue depth: < 100
- Processing rate: > 10 jobs/min
- Error rate: < 5%
- Rate limit hits: < 1%

---

## Quick Reference

### Do's ✅
- Use lazy queues for large backlogs
- Set prefetch = concurrency
- Implement idempotency keys
- Use distributed rate limiting
- Enable publisher confirms
- Add circuit breaker
- Set max queue length

### Don'ts ❌
- Don't set prefetch too high
- Don't ack before processing completes
- Don't skip deduplication
- Don't ignore rate limits
- Don't process without circuit breaker
- Don't use default queue settings

---

## Implementation Order

1. **Queue Setup**: Configure queues with lazy mode and max length
2. **Idempotency**: Add idempotency key generation and checking
3. **Rate Limiting**: Implement token bucket + distributed limiter
4. **Worker**: Set prefetch, add deduplication, rate limiting
5. **Circuit Breaker**: Add failure detection
6. **Publisher Confirms**: Ensure message persistence
7. **Monitoring**: Track key metrics

---

## Troubleshooting

**Problem:** Queue growing too large
- **Solution:** Enable lazy queues, set max length, check worker scaling

**Problem:** Duplicate processing
- **Solution:** Verify idempotency keys, check Redis connectivity

**Problem:** Rate limit errors
- **Solution:** Reduce worker concurrency, verify rate limiter is working

**Problem:** Messages lost
- **Solution:** Enable publisher confirms, check durable queues

**Problem:** Workers idle but queue full
- **Solution:** Check prefetch settings, verify workers are consuming

