# Redis Best Practices Implementation Guide

## Table of Contents
1. [Connection Management](#connection-management)
2. [Error Handling & Resilience](#error-handling--resilience)
3. [Memory Optimization](#memory-optimization)
4. [Data Structure Selection](#data-structure-selection)
5. [Performance Optimization](#performance-optimization)
6. [Security](#security)
7. [Cloud Run / Serverless Considerations](#cloud-run--serverless-considerations)
8. [Implementation Patterns](#implementation-patterns)

---

## Connection Management

### 1. Connection Pooling

**Best Practice:** Use connection pooling to reuse connections and reduce overhead.

```typescript
import Redis from 'ioredis';

// Single connection (not recommended for production)
const redis = new Redis(process.env.REDIS_URL);

// Connection pool (recommended)
const redis = new Redis(process.env.REDIS_URL, {
  maxRetriesPerRequest: 3,
  enableReadyCheck: true,
  lazyConnect: true, // Don't connect immediately
  keepAlive: 30000, // Keep connection alive
  connectTimeout: 10000, // 10 second timeout
  retryStrategy: (times) => {
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
});
```

### 2. Connection Reuse

**Best Practice:** Create singleton connection that's reused across the application.

```typescript
class RedisService {
  private static instance: Redis | null = null;

  static getInstance(): Redis {
    if (!RedisService.instance) {
      RedisService.instance = new Redis(process.env.REDIS_URL!, {
        maxRetriesPerRequest: 3,
        enableReadyCheck: true,
        lazyConnect: true,
        retryStrategy: (times) => {
          if (times > 3) {
            return null; // Stop retrying after 3 attempts
          }
          return Math.min(times * 50, 2000);
        },
        reconnectOnError: (err) => {
          const targetError = 'READONLY';
          if (err.message.includes(targetError)) {
            return true; // Reconnect on READONLY error
          }
          return false;
        },
      });

      // Error handling
      RedisService.instance.on('error', (err) => {
        console.error('Redis connection error:', err);
      });

      RedisService.instance.on('connect', () => {
        console.log('Redis connected');
      });

      RedisService.instance.on('ready', () => {
        console.log('Redis ready');
      });

      RedisService.instance.on('close', () => {
        console.log('Redis connection closed');
      });
    }

    return RedisService.instance;
  }

  static async disconnect(): Promise<void> {
    if (RedisService.instance) {
      await RedisService.instance.quit();
      RedisService.instance = null;
    }
  }
}
```

### 3. Graceful Shutdown

**Best Practice:** Properly close connections on shutdown.

```typescript
// In graceful shutdown handler
process.on('SIGTERM', async () => {
  console.log('Shutting down...');
  await RedisService.disconnect();
  process.exit(0);
});
```

---

## Error Handling & Resilience

### 1. Retry Strategy

**Best Practice:** Implement exponential backoff for retries.

```typescript
const redis = new Redis({
  host: process.env.REDIS_HOST,
  port: parseInt(process.env.REDIS_PORT || '6379'),
  retryStrategy: (times) => {
    if (times > 10) {
      return null; // Stop retrying after 10 attempts
    }
    // Exponential backoff: 50ms, 100ms, 200ms, 400ms, 800ms, 1600ms, 2000ms (max)
    return Math.min(times * 50, 2000);
  },
  reconnectOnError: (err) => {
    // Reconnect on specific errors
    const targetErrors = ['READONLY', 'ECONNREFUSED', 'ETIMEDOUT'];
    return targetErrors.some(target => err.message.includes(target));
  },
});
```

### 2. Circuit Breaker Pattern

**Best Practice:** Stop making requests when Redis is failing.

```typescript
class RedisCircuitBreaker {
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
        throw new Error('Redis circuit breaker is open');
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
        console.error('Redis circuit breaker opened');
      }
      throw error;
    }
  }
}
```

### 3. Fallback Behavior

**Best Practice:** Gracefully degrade when Redis is unavailable.

```typescript
async function getWithFallback<T>(
  key: string,
  fallback: () => Promise<T>
): Promise<T> {
  try {
    const value = await redis.get(key);
    if (value) {
      return JSON.parse(value) as T;
    }
    // Cache miss, use fallback
    const result = await fallback();
    // Store in cache (non-blocking)
    redis.setex(key, 3600, JSON.stringify(result)).catch(console.error);
    return result;
  } catch (error) {
    console.error('Redis error, using fallback:', error);
    return fallback(); // Fallback to direct operation
  }
}
```

---

## Memory Optimization

### 1. Set TTL (Time-To-Live)

**Best Practice:** Always set expiration for cache entries.

```typescript
// Set with expiration
await redis.setex('key', 3600, 'value'); // Expires in 1 hour

// Or use SET with EX option
await redis.set('key', 'value', 'EX', 3600);

// Update expiration
await redis.expire('key', 7200); // Extend to 2 hours
```

### 2. Use Appropriate Data Structures

**Best Practice:** Choose the right structure for your use case.

```typescript
// ❌ Bad: Storing JSON as string
await redis.set('user:123', JSON.stringify({ name: 'John', age: 30 }));

// ✅ Good: Use hash for objects
await redis.hset('user:123', {
  name: 'John',
  age: '30',
});
await redis.expire('user:123', 3600);

// ✅ Good: Use sorted set for rate limiting
await redis.zadd('ratelimit:api', Date.now(), `${Date.now()}-${Math.random()}`);
await redis.zremrangebyscore('ratelimit:api', 0, Date.now() - 60000);
await redis.expire('ratelimit:api', 120); // Clean up after 2 minutes
```

### 3. Memory-Efficient Patterns

```typescript
// Use hashes instead of separate keys
// ❌ Bad: Multiple keys
await redis.set('user:123:name', 'John');
await redis.set('user:123:age', '30');

// ✅ Good: Single hash
await redis.hset('user:123', { name: 'John', age: '30' });

// Use integers when possible (more memory efficient)
await redis.set('counter', '100'); // String
await redis.set('counter', 100); // Integer (more efficient)
```

---

## Data Structure Selection

### Use Cases for Each Structure

| Structure | Use Case | Example |
|-----------|----------|---------|
| **String** | Simple key-value, counters | `SET user:123:name "John"` |
| **Hash** | Objects with multiple fields | `HSET user:123 name "John" age "30"` |
| **List** | Queues, stacks, timelines | `LPUSH queue:jobs "job1"` |
| **Set** | Unique items, tags, memberships | `SADD tags:post:123 "tech" "redis"` |
| **Sorted Set** | Rankings, rate limiting, time-series | `ZADD leaderboard 100 "player1"` |

### Rate Limiting with Sorted Sets

```typescript
async function checkRateLimit(
  redis: Redis,
  key: string,
  limit: number,
  windowMs: number
): Promise<{ allowed: boolean; remaining: number; resetAt: number }> {
  const now = Date.now();
  const windowStart = now - windowMs;

  // Use pipeline for atomic operations
  const pipeline = redis.pipeline();
  
  // Remove old entries
  pipeline.zremrangebyscore(key, 0, windowStart);
  
  // Count current requests
  pipeline.zcard(key);
  
  // Add current request
  pipeline.zadd(key, now, `${now}-${Math.random()}`);
  
  // Set expiration
  pipeline.expire(key, Math.ceil(windowMs / 1000));

  const results = await pipeline.exec();
  const count = results?.[1]?.[1] as number || 0;

  if (count >= limit) {
    // Get oldest request time
    const oldest = await redis.zrange(key, 0, 0, 'WITHSCORES');
    const resetAt = oldest.length > 0
      ? parseInt(oldest[1]) + windowMs
      : now + windowMs;
    
    return { allowed: false, remaining: 0, resetAt };
  }

  return { allowed: true, remaining: limit - count - 1, resetAt: now + windowMs };
}
```

---

## Performance Optimization

### 1. Pipelining

**Best Practice:** Batch multiple commands to reduce round trips.

```typescript
// ❌ Bad: Multiple round trips
await redis.set('key1', 'value1');
await redis.set('key2', 'value2');
await redis.set('key3', 'value3');

// ✅ Good: Pipeline
const pipeline = redis.pipeline();
pipeline.set('key1', 'value1');
pipeline.set('key2', 'value2');
pipeline.set('key3', 'value3');
await pipeline.exec();
```

### 2. Lua Scripts for Atomic Operations

**Best Practice:** Use Lua scripts for complex atomic operations.

```typescript
// Rate limiting with atomic check-and-increment
const rateLimitScript = `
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
    local resetAt = tonumber(oldest[2]) + window
    return {0, resetAt - now}
  end
`;

async function checkRateLimitAtomic(
  redis: Redis,
  key: string,
  limit: number,
  windowMs: number
): Promise<{ allowed: boolean; waitTime?: number }> {
  const result = await redis.eval(
    rateLimitScript,
    1,
    key,
    limit.toString(),
    windowMs.toString(),
    Date.now().toString()
  ) as [number, number];

  const [allowed, value] = result;
  if (allowed === 1) {
    return { allowed: true };
  } else {
    return { allowed: false, waitTime: value };
  }
}
```

### 3. Avoid Expensive Operations

**Best Practice:** Never use `KEYS` in production, use `SCAN` instead.

```typescript
// ❌ Bad: Blocks Redis
const keys = await redis.keys('user:*');

// ✅ Good: Non-blocking iteration
async function scanKeys(pattern: string): Promise<string[]> {
  const keys: string[] = [];
  let cursor = '0';

  do {
    const result = await redis.scan(cursor, 'MATCH', pattern, 'COUNT', 100);
    cursor = result[0];
    keys.push(...result[1]);
  } while (cursor !== '0');

  return keys;
}
```

---

## Security

### 1. Authentication

```typescript
const redis = new Redis({
  host: process.env.REDIS_HOST,
  port: parseInt(process.env.REDIS_PORT || '6379'),
  password: process.env.REDIS_PASSWORD, // Always use password
  db: 0, // Use database 0 (or namespace with key prefixes)
});
```

### 2. TLS Encryption

```typescript
const redis = new Redis({
  host: process.env.REDIS_HOST,
  port: parseInt(process.env.REDIS_PORT || '6380'), // TLS port
  password: process.env.REDIS_PASSWORD,
  tls: {
    rejectUnauthorized: true, // Verify certificate
  },
});
```

### 3. Key Namespacing

**Best Practice:** Use prefixes to organize keys.

```typescript
const KEY_PREFIX = 'meowacc:';

function getKey(key: string): string {
  return `${KEY_PREFIX}${key}`;
}

// Usage
await redis.set(getKey('idempotency:abc123'), 'job-id');
await redis.set(getKey('ratelimit:api'), 'value');
```

---

## Cloud Run / Serverless Considerations

### 1. Connection Lifecycle

**Best Practice:** Handle connection lifecycle for serverless environments.

```typescript
class ServerlessRedis {
  private redis: Redis | null = null;
  private connectionPromise: Promise<Redis> | null = null;

  async getConnection(): Promise<Redis> {
    if (this.redis && this.redis.status === 'ready') {
      return this.redis;
    }

    if (this.connectionPromise) {
      return this.connectionPromise;
    }

    this.connectionPromise = this.connect();
    return this.connectionPromise;
  }

  private async connect(): Promise<Redis> {
    const redis = new Redis(process.env.REDIS_URL!, {
      maxRetriesPerRequest: 3,
      enableReadyCheck: true,
      lazyConnect: true,
      keepAlive: 30000,
      connectTimeout: 10000,
      retryStrategy: (times) => {
        if (times > 3) return null;
        return Math.min(times * 50, 2000);
      },
    });

    await redis.connect();
    this.redis = redis;
    this.connectionPromise = null;

    return redis;
  }

  async disconnect(): Promise<void> {
    if (this.redis) {
      await this.redis.quit();
      this.redis = null;
    }
  }
}
```

### 2. Connection Pooling for Serverless

**Best Practice:** Use connection pooling services like Upstash or Redis Cloud.

```typescript
// Upstash Redis (serverless-friendly)
import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});
```

---

## Implementation Patterns

### Complete Redis Service with Best Practices

```typescript
import Redis from 'ioredis';

class RedisService {
  private static instance: Redis | null = null;
  private static connectionPromise: Promise<Redis> | null = null;

  static getInstance(): Redis {
    if (RedisService.instance && RedisService.instance.status === 'ready') {
      return RedisService.instance;
    }

    if (!RedisService.connectionPromise) {
      RedisService.connectionPromise = RedisService.connect();
    }

    // Return existing instance while connecting
    if (RedisService.instance) {
      return RedisService.instance;
    }

    throw new Error('Redis not initialized');
  }

  private static async connect(): Promise<Redis> {
    const redis = new Redis(process.env.REDIS_URL!, {
      maxRetriesPerRequest: 3,
      enableReadyCheck: true,
      lazyConnect: true,
      keepAlive: 30000,
      connectTimeout: 10000,
      retryStrategy: (times) => {
        if (times > 3) {
          return null; // Stop retrying
        }
        return Math.min(times * 50, 2000);
      },
      reconnectOnError: (err) => {
        const targetErrors = ['READONLY', 'ECONNREFUSED', 'ETIMEDOUT'];
        return targetErrors.some(target => err.message.includes(target));
      },
    });

    // Event handlers
    redis.on('error', (err) => {
      console.error('Redis error:', err);
    });

    redis.on('connect', () => {
      console.log('Redis connecting...');
    });

    redis.on('ready', () => {
      console.log('Redis ready');
      RedisService.instance = redis;
      RedisService.connectionPromise = null;
    });

    redis.on('close', () => {
      console.log('Redis connection closed');
      RedisService.instance = null;
    });

    await redis.connect();
    return redis;
  }

  static async disconnect(): Promise<void> {
    if (RedisService.instance) {
      await RedisService.instance.quit();
      RedisService.instance = null;
    }
    RedisService.connectionPromise = null;
  }

  // Helper methods with error handling
  static async get(key: string): Promise<string | null> {
    try {
      const redis = RedisService.getInstance();
      return await redis.get(key);
    } catch (error) {
      console.error('Redis get error:', error);
      return null; // Graceful degradation
    }
  }

  static async setex(key: string, seconds: number, value: string): Promise<boolean> {
    try {
      const redis = RedisService.getInstance();
      await redis.setex(key, seconds, value);
      return true;
    } catch (error) {
      console.error('Redis setex error:', error);
      return false; // Graceful degradation
    }
  }

  static async exists(key: string): Promise<boolean> {
    try {
      const redis = RedisService.getInstance();
      const result = await redis.exists(key);
      return result === 1;
    } catch (error) {
      console.error('Redis exists error:', error);
      return false;
    }
  }

  // Pipeline helper
  static async pipeline(commands: Array<[string, ...any[]]>): Promise<any[]> {
    try {
      const redis = RedisService.getInstance();
      const pipeline = redis.pipeline();
      
      for (const [command, ...args] of commands) {
        (pipeline as any)[command](...args);
      }
      
      const results = await pipeline.exec();
      return results?.map(([err, result]) => err || result) || [];
    } catch (error) {
      console.error('Redis pipeline error:', error);
      return [];
    }
  }
}

export default RedisService;
```

---

## Recommended Configuration

### Environment Variables

```bash
# Redis URL (full connection string)
REDIS_URL=redis://:password@host:port/db

# Or separate components
REDIS_HOST=your-redis-host
REDIS_PORT=6379
REDIS_PASSWORD=your-password
REDIS_DB=0

# For TLS
REDIS_TLS=true
```

### Connection Options

```typescript
{
  maxRetriesPerRequest: 3,      // Max retries per command
  enableReadyCheck: true,       // Wait for ready before commands
  lazyConnect: true,            // Don't connect immediately
  keepAlive: 30000,             // Keep connection alive (30s)
  connectTimeout: 10000,        // Connection timeout (10s)
  commandTimeout: 5000,         // Command timeout (5s)
  retryStrategy: (times) => {   // Custom retry logic
    if (times > 3) return null;
    return Math.min(times * 50, 2000);
  },
}
```

---

## Monitoring

### Key Metrics to Track

```typescript
// Connection status
redis.status // 'ready', 'connecting', 'end', etc.

// Memory usage
const info = await redis.info('memory');
console.log('Memory:', info);

// Commands per second
const stats = await redis.info('stats');
console.log('Stats:', stats);

// Monitor slow commands
redis.config('SET', 'slowlog-log-slower-than', '10000'); // Log commands > 10ms
const slowlog = await redis.slowlog('GET', 10);
console.log('Slow commands:', slowlog);
```

---

## Summary Checklist

- [x] Use connection pooling/singleton pattern
- [x] Implement retry strategy with exponential backoff
- [x] Set TTL on all cache entries
- [x] Use appropriate data structures (hashes, sorted sets)
- [x] Use pipelining for batch operations
- [x] Use Lua scripts for atomic operations
- [x] Avoid `KEYS` command, use `SCAN` instead
- [x] Implement graceful degradation
- [x] Use key namespacing
- [x] Enable authentication and TLS
- [x] Handle connection lifecycle for serverless
- [x] Monitor performance metrics

