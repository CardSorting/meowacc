# Best Practices: Preventing Collisions & Optimizing Throughput

## Table of Contents
1. [Preventing Message Collisions](#preventing-message-collisions)
2. [API Rate Limiting Strategies](#api-rate-limiting-strategies)
3. [Throughput Optimization](#throughput-optimization)
4. [Implementation Patterns](#implementation-patterns)

---

## Preventing Message Collisions

### 1. Message Idempotency

**Problem:** Duplicate messages can cause the same job to be processed multiple times, wasting API quota and causing race conditions.

**Solution:** Implement idempotency keys and deduplication.

#### Pattern 1: Content-Based Deduplication

```typescript
import crypto from 'crypto';

interface JobMessage {
  jobId: string;
  type: 'analyze' | 'generate';
  payload: any;
  idempotencyKey?: string; // Add this
  timestamp: string;
}

function generateIdempotencyKey(image: string, prompt?: string): string {
  const content = prompt ? `${image}:${prompt}` : image;
  return crypto.createHash('sha256').update(content).digest('hex');
}

// In backend API - before publishing
async function publishJobWithDeduplication(
  queue: string,
  payload: any,
  priority: number
): Promise<string> {
  const idempotencyKey = generateIdempotencyKey(
    payload.image,
    payload.prompt
  );

  // Check Redis for existing job with same key
  const existingJobId = await redis.get(`idempotency:${idempotencyKey}`);
  if (existingJobId) {
    const existingJob = await jobStatus.get(existingJobId);
    if (existingJob && existingJob.status !== 'failed') {
      // Return existing job ID
      return existingJobId;
    }
  }

  // Create new job
  const jobId = uuidv4();
  await redis.setex(`idempotency:${idempotencyKey}`, 3600, jobId); // 1 hour TTL

  const message: JobMessage = {
    jobId,
    type: queue.replace('ai.', '') as 'analyze' | 'generate',
    payload,
    idempotencyKey,
    timestamp: new Date().toISOString(),
  };

  await rabbitMQ.publishJob(queue, message, priority);
  return jobId;
}
```

#### Pattern 2: Message Deduplication Plugin

RabbitMQ supports message deduplication via plugins. For CloudAMQP, use application-level deduplication:

```typescript
// Deduplication service
class MessageDeduplication {
  private processed = new Set<string>();
  private readonly ttl = 3600000; // 1 hour

  constructor(private redis: RedisClient) {}

  async isDuplicate(idempotencyKey: string): Promise<boolean> {
    const key = `dedup:${idempotencyKey}`;
    const exists = await this.redis.exists(key);
    
    if (exists) {
      return true;
    }

    // Mark as processed
    await this.redis.setex(key, this.ttl, '1');
    return false;
  }

  async markProcessed(idempotencyKey: string): Promise<void> {
    const key = `dedup:${idempotencyKey}`;
    await this.redis.setex(key, this.ttl, '1');
  }
}
```

### 2. Distributed Locking

**Problem:** Multiple workers processing the same job simultaneously.

**Solution:** Use Redis distributed locks.

```typescript
import Redlock from 'redlock';

class JobLockManager {
  private redlock: Redlock;

  constructor(redisClients: RedisClient[]) {
    this.redlock = new Redlock(redisClients, {
      driftFactor: 0.01,
      retryCount: 3,
      retryDelay: 200,
      retryJitter: 200,
    });
  }

  async acquireLock(jobId: string, ttl: number = 300000): Promise<Lock> {
    return await this.redlock.acquire([`lock:job:${jobId}`], ttl);
  }

  async processWithLock<T>(
    jobId: string,
    processor: () => Promise<T>
  ): Promise<T> {
    const lock = await this.acquireLock(jobId);
    
    try {
      // Check if already processed
      const status = await jobStatus.get(jobId);
      if (status?.status === 'completed' || status?.status === 'processing') {
        throw new Error('Job already being processed');
      }

      return await processor();
    } finally {
      await lock.release();
    }
  }
}
```

### 3. Message Acknowledgment Strategy

**Problem:** Messages can be redelivered if worker crashes, causing duplicate processing.

**Solution:** Use proper acknowledgment patterns.

```typescript
// Worker implementation with proper ack/nack
async function processJobWithAck(
  channel: amqp.Channel,
  msg: amqp.ConsumeMessage
): Promise<void> {
  const message: JobMessage = JSON.parse(msg.content.toString());
  const { jobId, idempotencyKey } = message;

  try {
    // Check if already processed (idempotency check)
    const existingStatus = await jobStatus.get(jobId);
    if (existingStatus?.status === 'completed') {
      console.log(`[${jobId}] Already completed, skipping`);
      channel.ack(msg);
      return;
    }

    // Acquire lock
    const lockManager = new JobLockManager([redis]);
    await lockManager.processWithLock(jobId, async () => {
      // Update status to processing
      await updateJobStatus(jobId, 'processing');

      // Process job
      if (message.type === 'analyze') {
        await processAnalyzeJob(message);
      } else {
        await processGenerateJob(message);
      }

      // Mark as processed in deduplication cache
      if (idempotencyKey) {
        await deduplication.markProcessed(idempotencyKey);
      }
    });

    // Acknowledge only after successful processing
    channel.ack(msg);
  } catch (error: any) {
    console.error(`[${jobId}] Processing failed:`, error);

    // Check retry count
    const retryCount = (msg.properties.headers?.['x-retry-count'] || 0) as number;
    const maxRetries = 3;

    if (retryCount < maxRetries && isRetryableError(error)) {
      // Requeue with retry count
      channel.nack(msg, false, true);
    } else {
      // Send to dead-letter queue
      channel.nack(msg, false, false);
    }
  }
}
```

### 4. Message Correlation IDs

**Problem:** Tracking related messages across queues.

**Solution:** Use correlation IDs for request tracing.

```typescript
interface JobMessage {
  jobId: string;
  correlationId: string; // Add correlation ID
  parentJobId?: string; // For dependent jobs
  type: 'analyze' | 'generate';
  payload: any;
  timestamp: string;
}

// In backend
const correlationId = req.headers['x-correlation-id'] || uuidv4();
const message: JobMessage = {
  jobId: uuidv4(),
  correlationId,
  type: 'analyze',
  payload: { image },
  timestamp: new Date().toISOString(),
};
```

---

## API Rate Limiting Strategies

### 1. Token Bucket Algorithm

**Best for:** Allowing bursts while maintaining average rate.

```typescript
class TokenBucket {
  private tokens: number;
  private lastRefill: number;
  private readonly capacity: number;
  private readonly refillRate: number; // tokens per second

  constructor(capacity: number, refillRate: number) {
    this.capacity = capacity;
    this.refillRate = refillRate;
    this.tokens = capacity;
    this.lastRefill = Date.now();
  }

  async acquire(tokens: number = 1): Promise<boolean> {
    this.refill();
    
    if (this.tokens >= tokens) {
      this.tokens -= tokens;
      return true;
    }
    
    return false;
  }

  async waitForTokens(tokens: number = 1): Promise<void> {
    while (!(await this.acquire(tokens))) {
      const waitTime = this.getWaitTime(tokens);
      await new Promise(resolve => setTimeout(resolve, waitTime));
      this.refill();
    }
  }

  private refill(): void {
    const now = Date.now();
    const elapsed = (now - this.lastRefill) / 1000;
    const tokensToAdd = elapsed * this.refillRate;
    
    this.tokens = Math.min(this.capacity, this.tokens + tokensToAdd);
    this.lastRefill = now;
  }

  private getWaitTime(tokens: number): number {
    const needed = tokens - this.tokens;
    return Math.ceil((needed / this.refillRate) * 1000);
  }
}

// Usage in worker
const geminiRateLimiter = new TokenBucket(
  15, // 15 requests capacity (burst)
  15 / 60 // 15 requests per minute = 0.25 tokens/second
);

async function callGeminiAPI(params: any): Promise<any> {
  await geminiRateLimiter.waitForTokens(1);
  return await ai.models.generateContent(params);
}
```

### 2. Sliding Window Rate Limiting

**Best for:** More accurate rate limiting over time windows.

```typescript
import { Redis } from 'ioredis';

class SlidingWindowRateLimiter {
  constructor(private redis: Redis) {}

  async checkLimit(
    key: string,
    limit: number,
    windowMs: number
  ): Promise<{ allowed: boolean; remaining: number; resetAt: number }> {
    const now = Date.now();
    const windowStart = now - windowMs;

    // Use Redis sorted set for sliding window
    const pipeline = this.redis.pipeline();
    
    // Remove old entries
    pipeline.zremrangebyscore(key, 0, windowStart);
    
    // Count current requests
    pipeline.zcard(key);
    
    // Add current request
    pipeline.zadd(key, now, `${now}-${Math.random()}`);
    
    // Set expiry
    pipeline.expire(key, Math.ceil(windowMs / 1000));
    
    const results = await pipeline.exec();
    const currentCount = results?.[1]?.[1] as number || 0;

    if (currentCount >= limit) {
      // Get oldest request time
      const oldest = await this.redis.zrange(key, 0, 0, 'WITHSCORES');
      const resetAt = oldest.length > 0 
        ? parseInt(oldest[1]) + windowMs 
        : now + windowMs;

      return {
        allowed: false,
        remaining: 0,
        resetAt,
      };
    }

    return {
      allowed: true,
      remaining: limit - currentCount - 1,
      resetAt: now + windowMs,
    };
  }
}

// Usage
const rateLimiter = new SlidingWindowRateLimiter(redis);

async function processWithRateLimit(jobId: string): Promise<void> {
  const limit = await rateLimiter.checkLimit(
    'gemini:api:rate',
    15, // 15 requests
    60000 // per minute
  );

  if (!limit.allowed) {
    const waitTime = limit.resetAt - Date.now();
    console.log(`[${jobId}] Rate limited, waiting ${waitTime}ms`);
    await new Promise(resolve => setTimeout(resolve, waitTime));
    return processWithRateLimit(jobId); // Retry
  }

  // Proceed with API call
  await callGeminiAPI(/* ... */);
}
```

### 3. Distributed Rate Limiting with Redis

**Best for:** Multiple workers sharing the same rate limit.

```typescript
class DistributedRateLimiter {
  constructor(private redis: Redis) {}

  async acquire(
    resource: string,
    limit: number,
    windowMs: number
  ): Promise<{ acquired: boolean; waitTime?: number }> {
    const key = `ratelimit:${resource}`;
    const now = Date.now();
    const windowStart = now - windowMs;

    // Lua script for atomic operation
    const lua = `
      local key = KEYS[1]
      local limit = tonumber(ARGV[1])
      local window = tonumber(ARGV[2])
      local now = tonumber(ARGV[3])
      
      -- Remove old entries
      redis.call('zremrangebyscore', key, 0, now - window)
      
      -- Count current
      local count = redis.call('zcard', key)
      
      if count < limit then
        -- Add current request
        redis.call('zadd', key, now, now)
        redis.call('expire', key, math.ceil(window / 1000))
        return {1, limit - count - 1}
      else
        -- Get oldest
        local oldest = redis.call('zrange', key, 0, 0, 'WITHSCORES')
        if #oldest > 0 then
          local resetAt = tonumber(oldest[2]) + window
          return {0, resetAt - now}
        else
          return {0, window}
        end
      end
    `;

    const result = await this.redis.eval(
      lua,
      1,
      key,
      limit.toString(),
      windowMs.toString(),
      now.toString()
    ) as [number, number];

    const [acquired, value] = result;

    if (acquired === 1) {
      return { acquired: true };
    } else {
      return { acquired: false, waitTime: value };
    }
  }
}
```

### 4. Adaptive Rate Limiting

**Best for:** Adjusting limits based on API response patterns.

```typescript
class AdaptiveRateLimiter {
  private baseLimit: number;
  private currentLimit: number;
  private errorCount: number = 0;
  private successCount: number = 0;
  private readonly windowMs = 60000;

  constructor(baseLimit: number) {
    this.baseLimit = baseLimit;
    this.currentLimit = baseLimit;
  }

  async checkLimit(): Promise<boolean> {
    // Adjust based on recent errors
    if (this.errorCount > 5) {
      // Reduce limit if too many errors
      this.currentLimit = Math.max(1, this.currentLimit * 0.8);
      this.errorCount = 0;
    } else if (this.successCount > 20) {
      // Gradually increase if stable
      this.currentLimit = Math.min(
        this.baseLimit,
        this.currentLimit * 1.1
      );
      this.successCount = 0;
    }

    // Use token bucket with adaptive limit
    return await tokenBucket.acquire();
  }

  recordSuccess(): void {
    this.successCount++;
    this.errorCount = Math.max(0, this.errorCount - 1);
  }

  recordError(): void {
    this.errorCount++;
    this.successCount = Math.max(0, this.successCount - 1);
  }
}
```

---

## Throughput Optimization

### 1. Optimal Prefetch Configuration

**Best Practice:** Set prefetch to match worker concurrency.

```typescript
// Worker setup
const WORKER_CONCURRENCY = 2; // Process 2 jobs concurrently
const PREFETCH_COUNT = WORKER_CONCURRENCY; // Match prefetch to concurrency

await channel.prefetch(PREFETCH_COUNT);

// This ensures:
// - Each worker gets exactly 2 unacknowledged messages
// - Fair distribution across multiple workers
// - No worker gets overwhelmed
```

### 2. Connection Pooling

**Best Practice:** Reuse connections, pool channels.

```typescript
class RabbitMQConnectionPool {
  private connections: amqp.Connection[] = [];
  private channels: amqp.Channel[] = [];
  private readonly maxConnections = 5;
  private readonly channelsPerConnection = 10;

  async getChannel(): Promise<amqp.Channel> {
    // Reuse existing channel if available
    if (this.channels.length > 0) {
      const channel = this.channels.pop()!;
      if (channel.connection.ready) {
        return channel;
      }
    }

    // Create new connection if needed
    if (this.connections.length < this.maxConnections) {
      const connection = await amqp.connect(AMQP_URL);
      this.connections.push(connection);

      // Create channels for this connection
      for (let i = 0; i < this.channelsPerConnection; i++) {
        const channel = await connection.createChannel();
        this.channels.push(channel);
      }
    }

    return this.channels.pop()!;
  }

  async releaseChannel(channel: amqp.Channel): Promise<void> {
    if (channel.connection.ready) {
      this.channels.push(channel);
    }
  }
}
```

### 3. Batch Processing

**Best Practice:** Process multiple jobs in batches when possible.

```typescript
class BatchProcessor {
  private batch: JobMessage[] = [];
  private readonly batchSize = 5;
  private readonly batchTimeout = 5000; // 5 seconds

  async addToBatch(job: JobMessage): Promise<void> {
    this.batch.push(job);

    if (this.batch.length >= this.batchSize) {
      await this.processBatch();
    } else {
      // Process after timeout if batch not full
      setTimeout(() => {
        if (this.batch.length > 0) {
          this.processBatch();
        }
      }, this.batchTimeout);
    }
  }

  private async processBatch(): Promise<void> {
    const jobs = this.batch.splice(0, this.batchSize);
    
    // Process in parallel (respecting rate limits)
    await Promise.all(
      jobs.map(job => this.processJob(job))
    );
  }
}
```

### 4. Lazy Queues for Large Backlogs

**Best Practice:** Use lazy queues to prevent memory issues.

```typescript
// Queue configuration
await channel.assertQueue('ai.analyze', {
  durable: true,
  arguments: {
    'x-queue-mode': 'lazy', // Store on disk instead of RAM
    'x-max-length': 10000, // Max queue length
    'x-message-ttl': 300000, // 5 minutes TTL
    'x-max-priority': 10,
  },
});
```

### 5. Publisher Confirms

**Best Practice:** Ensure messages are persisted before acknowledging.

```typescript
// Enable publisher confirms
await channel.assertQueue('ai.analyze', { durable: true });
await channel.confirmSelect();

// Publish with confirmation
const sent = channel.publish(
  '',
  'ai.analyze',
  Buffer.from(JSON.stringify(message)),
  { persistent: true }
);

if (!sent) {
  await new Promise<void>((resolve, reject) => {
    channel.once('drain', resolve);
    channel.once('error', reject);
  });
}

// Wait for confirmation
await new Promise<void>((resolve, reject) => {
  channel.once('ack', () => resolve());
  channel.once('nack', () => reject(new Error('Message not confirmed')));
});
```

### 6. Circuit Breaker Pattern

**Best Practice:** Stop processing when API is failing.

```typescript
class CircuitBreaker {
  private failures = 0;
  private lastFailureTime = 0;
  private state: 'closed' | 'open' | 'half-open' = 'closed';
  
  private readonly failureThreshold = 5;
  private readonly timeout = 60000; // 1 minute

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
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }

  private onSuccess(): void {
    this.failures = 0;
    this.state = 'closed';
  }

  private onFailure(): void {
    this.failures++;
    this.lastFailureTime = Date.now();

    if (this.failures >= this.failureThreshold) {
      this.state = 'open';
      console.error('Circuit breaker opened');
    }
  }
}

// Usage
const circuitBreaker = new CircuitBreaker();

async function processJob(job: JobMessage): Promise<void> {
  await circuitBreaker.execute(async () => {
    return await callGeminiAPI(/* ... */);
  });
}
```

### 7. Worker Auto-Scaling Configuration

**Best Practice:** Scale workers based on queue depth.

```yaml
# Cloud Run service configuration
apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: meowacc-worker
spec:
  template:
    metadata:
      annotations:
        autoscaling.knative.dev/minScale: "1"
        autoscaling.knative.dev/maxScale: "10"
        autoscaling.knative.dev/target: "100" # Queue depth target
    spec:
      containers:
      - image: gcr.io/project/meowacc-worker
        env:
        - name: WORKER_CONCURRENCY
          value: "2"
        resources:
          limits:
            cpu: "2"
            memory: "2Gi"
```

---

## Implementation Patterns

### Complete Worker with All Best Practices

```typescript
import amqp from 'amqplib';
import { Redis } from 'ioredis';
import { GoogleGenAI } from '@google/genai';

class OptimizedWorker {
  private channel: amqp.Channel;
  private rateLimiter: DistributedRateLimiter;
  private deduplication: MessageDeduplication;
  private lockManager: JobLockManager;
  private circuitBreaker: CircuitBreaker;
  private tokenBucket: TokenBucket;

  constructor(
    private redis: Redis,
    private gemini: GoogleGenAI
  ) {
    this.rateLimiter = new DistributedRateLimiter(redis);
    this.deduplication = new MessageDeduplication(redis);
    this.lockManager = new JobLockManager([redis]);
    this.circuitBreaker = new CircuitBreaker();
    this.tokenBucket = new TokenBucket(15, 15 / 60);
  }

  async start(): Promise<void> {
    const connection = await amqp.connect(AMQP_URL);
    this.channel = await connection.createChannel();
    
    // Set prefetch
    await this.channel.prefetch(WORKER_CONCURRENCY);

    // Consume with all protections
    await this.channel.consume('ai.analyze', (msg) => {
      if (msg) {
        this.processMessage(msg).catch(console.error);
      }
    });
  }

  private async processMessage(msg: amqp.ConsumeMessage): Promise<void> {
    const message: JobMessage = JSON.parse(msg.content.toString());
    const { jobId, idempotencyKey } = message;

    try {
      // 1. Deduplication check
      if (idempotencyKey) {
        const isDuplicate = await this.deduplication.isDuplicate(idempotencyKey);
        if (isDuplicate) {
          console.log(`[${jobId}] Duplicate detected, skipping`);
          this.channel.ack(msg);
          return;
        }
      }

      // 2. Distributed lock
      await this.lockManager.processWithLock(jobId, async () => {
        // 3. Rate limiting
        const rateLimit = await this.rateLimiter.acquire(
          'gemini:api',
          15,
          60000
        );

        if (!rateLimit.acquired) {
          await new Promise(resolve => 
            setTimeout(resolve, rateLimit.waitTime || 1000)
          );
          return this.processMessage(msg); // Retry
        }

        // 4. Token bucket
        await this.tokenBucket.waitForTokens(1);

        // 5. Circuit breaker
        await this.circuitBreaker.execute(async () => {
          // 6. Process job
          await this.processJob(message);

          // 7. Mark as processed
          if (idempotencyKey) {
            await this.deduplication.markProcessed(idempotencyKey);
          }
        });

        this.circuitBreaker.recordSuccess();
      });

      // 8. Acknowledge
      this.channel.ack(msg);
    } catch (error: any) {
      console.error(`[${jobId}] Error:`, error);
      this.circuitBreaker.recordError();

      // Retry logic
      const retryCount = msg.properties.headers?.['x-retry-count'] || 0;
      if (retryCount < 3 && this.isRetryableError(error)) {
        this.channel.nack(msg, false, true);
      } else {
        this.channel.nack(msg, false, false); // DLQ
      }
    }
  }

  private isRetryableError(error: any): boolean {
    // Retry on rate limits, timeouts, network errors
    return (
      error.status === 429 ||
      error.status === 503 ||
      error.code === 'ETIMEDOUT' ||
      error.code === 'ECONNRESET'
    );
  }
}
```

---

## Summary of Best Practices

### ✅ Preventing Collisions
1. **Idempotency keys** - Prevent duplicate processing
2. **Distributed locks** - Prevent concurrent processing
3. **Proper ack/nack** - Handle message redelivery correctly
4. **Deduplication cache** - Check before processing

### ✅ Rate Limiting
1. **Token bucket** - Allow bursts, maintain average
2. **Sliding window** - Accurate rate limiting
3. **Distributed limiting** - Shared across workers
4. **Adaptive limiting** - Adjust based on errors

### ✅ Throughput Optimization
1. **Optimal prefetch** - Match worker concurrency
2. **Connection pooling** - Reuse connections
3. **Lazy queues** - Handle large backlogs
4. **Publisher confirms** - Ensure persistence
5. **Circuit breaker** - Stop on failures
6. **Auto-scaling** - Scale based on queue depth

### 📊 Recommended Configuration

```typescript
// Queue Configuration
{
  durable: true,
  arguments: {
    'x-queue-mode': 'lazy',
    'x-max-length': 10000,
    'x-message-ttl': 300000,
    'x-max-priority': 10,
  }
}

// Worker Configuration
{
  prefetch: 2, // Match concurrency
  concurrency: 2, // Process 2 jobs at once
  maxRetries: 3,
  retryDelay: 1000,
}

// Rate Limiting
{
  limit: 15, // requests
  window: 60000, // per minute
  algorithm: 'token-bucket', // or 'sliding-window'
}
```

