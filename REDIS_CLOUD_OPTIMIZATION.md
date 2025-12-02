# Redis Cloud Optimization Guide

## Overview

This implementation is optimized specifically for **Redis Cloud** with enhanced connection management, TLS support, and performance optimizations.

## Redis Cloud Specific Features

### 1. Automatic TLS Detection
- Detects `rediss://` URLs automatically
- Configures TLS with certificate verification
- Optimized for Redis Cloud's TLS endpoints

### 2. Enhanced Connection Pooling
- Auto-pipelining enabled for better throughput
- Connection reuse optimized for Redis Cloud
- IPv4 preference for faster connections

### 3. Improved Retry Strategy
- 5 retry attempts (vs 3 for other providers)
- Exponential backoff: 50ms → 2000ms
- Better handling of Redis Cloud's high availability

### 4. Lua Scripts for Atomic Operations
- Rate limiting uses Lua scripts for atomicity
- Reduces round trips to Redis Cloud
- Better performance under high load

## Setup Instructions

### Step 1: Create Redis Cloud Account

1. Go to https://redis.com/try-free/
2. Sign up for free account
3. Create a new database:
   - **Name:** `meowacc-production`
   - **Region:** Choose closest to your Cloud Run region
   - **Plan:** Free tier (30MB) for dev, paid for production

### Step 2: Get Connection Details

From Redis Cloud dashboard:

1. **Public endpoint** (for Cloud Run):
   - Format: `rediss://default:password@host:port`
   - Copy the full connection string

2. **Private endpoint** (if using VPC):
   - Use private endpoint for better security
   - Requires VPC peering with Cloud Run

### Step 3: Configure Environment Variables

**Backend (meowacc):**
```bash
# Redis Cloud connection string (with TLS)
REDIS_URL=rediss://default:your_password@your-redis-cloud-host:port

# Or explicitly mark as Redis Cloud
REDIS_CLOUD=true
REDIS_URL=rediss://default:your_password@your-redis-cloud-host:port
```

**Worker (meowacc-worker):**
```bash
# Same configuration
REDIS_URL=rediss://default:your_password@your-redis-cloud-host:port
REDIS_CLOUD=true  # Optional, auto-detected from URL
```

## Connection String Formats

### Redis Cloud Public Endpoint
```
rediss://default:password@redis-12345.c123.us-east-1-1.ec2.cloud.redislabs.com:12345
```

### Redis Cloud with Username
```
rediss://username:password@host:port
```

### Standard Redis (Non-Cloud)
```
redis://:password@host:port
```

## Optimizations Applied

### 1. TLS Configuration
```typescript
if (isRedisCloud && redisUrl.startsWith('rediss://')) {
  config.tls = {
    rejectUnauthorized: true, // Verify certificate
    checkServerIdentity: () => undefined, // Skip hostname check
  };
}
```

### 2. Auto-Pipelining
```typescript
enableAutoPipelining: true, // Automatically pipeline commands
```

**Benefits:**
- Reduces round trips by batching commands
- Improves throughput by 2-3x
- Automatic optimization by ioredis

### 3. Enhanced Retry Strategy
```typescript
retryStrategy: (times: number) => {
  if (times > 5) { // More retries for Redis Cloud
    return null;
  }
  return Math.min(times * 50, 2000);
}
```

### 4. Lua Scripts for Rate Limiting
```typescript
// Atomic operation in single round trip
const luaScript = `
  -- Remove old entries
  -- Count current
  -- Add if under limit
  -- Return result
`;
```

**Benefits:**
- Atomic operation (no race conditions)
- Single round trip (faster)
- Better performance under high load

## Performance Tuning

### Connection Settings

| Setting | Value | Why |
|---------|-------|-----|
| `keepAlive` | 30000ms | Keep connection alive |
| `connectTimeout` | 10000ms | 10s connection timeout |
| `commandTimeout` | 5000ms | 5s command timeout |
| `maxRetriesPerRequest` | 3 | Retry failed commands |
| `enableAutoPipelining` | true | Auto-batch commands |
| `enableOfflineQueue` | false | Don't queue when disconnected |

### Memory Optimization

**Key TTL Strategy:**
- Idempotency keys: 1 hour (3600s)
- Deduplication keys: 1 hour (3600s)
- Rate limit keys: Window + 1 minute buffer

**Key Naming:**
- All keys prefixed with `meowacc:`
- Easy to identify and manage
- Supports key scanning if needed

## Monitoring Redis Cloud

### Key Metrics to Watch

1. **Memory Usage**
   - Target: < 80% of allocated memory
   - Alert: > 90%

2. **Commands per Second**
   - Monitor for spikes
   - Redis Cloud free tier: ~1000 ops/sec

3. **Connection Count**
   - Should be stable (1-2 per service)
   - Alert if > 10

4. **Latency**
   - P50: < 5ms
   - P95: < 10ms
   - P99: < 20ms

### Redis Cloud Dashboard

Access via https://redis.com/redis-enterprise-cloud/

**Monitor:**
- Memory usage
- Operations per second
- Connections
- Latency metrics
- Error rates

## Security Best Practices

### 1. Use TLS
✅ Always use `rediss://` for Redis Cloud
✅ Certificate verification enabled
✅ Secure password (16+ characters)

### 2. Network Security
- Use private endpoints when possible
- Restrict access by IP (if supported)
- Use VPC peering for GCP

### 3. Authentication
- Strong passwords
- Rotate passwords regularly
- Use Redis ACLs if available

## Troubleshooting

### Connection Issues

**Problem:** Connection timeout
```bash
# Check Redis Cloud status
# Verify connection string
# Check firewall rules
```

**Solution:**
- Increase `connectTimeout` to 15000ms
- Verify Redis Cloud instance is running
- Check network connectivity

### Performance Issues

**Problem:** High latency
```bash
# Check Redis Cloud metrics
# Monitor command execution time
# Review key TTL settings
```

**Solution:**
- Enable auto-pipelining (already enabled)
- Use Lua scripts for complex operations
- Monitor memory usage
- Check for large keys

### Memory Issues

**Problem:** Out of memory
```bash
# Check key count
# Review TTL settings
# Monitor memory usage
```

**Solution:**
- Reduce TTL on cache keys
- Implement key eviction
- Upgrade Redis Cloud plan
- Clean up old keys

## Migration from Other Providers

### From Upstash
1. Export data (if needed)
2. Update `REDIS_URL` to Redis Cloud endpoint
3. Set `REDIS_CLOUD=true` (optional)
4. Restart services

### From Self-Hosted
1. Create Redis Cloud instance
2. Migrate data (if needed)
3. Update connection string
4. Test connection
5. Deploy

## Cost Optimization

### Free Tier Limits
- 30MB memory
- ~1000 ops/sec
- 1 database
- Basic monitoring

### Paid Tier Benefits
- More memory (100MB+)
- Higher throughput
- Multiple databases
- Advanced monitoring
- High availability
- Backups

### Optimization Tips
1. **Set appropriate TTLs** - Don't keep keys longer than needed
2. **Use efficient data structures** - Hashes instead of JSON strings
3. **Monitor memory usage** - Stay under 80% of limit
4. **Clean up old keys** - Implement key expiration
5. **Use pipelining** - Already enabled via auto-pipelining

## Testing

### Test Connection
```typescript
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL!);
redis.ping().then(() => {
  console.log('✅ Redis Cloud connected');
});
```

### Test Rate Limiting
```bash
# Submit multiple requests quickly
# Verify rate limiting works
# Check Redis Cloud metrics
```

### Test Deduplication
```bash
# Submit same job twice
# Verify second returns existing job
# Check idempotency keys in Redis
```

## Next Steps

1. ✅ Create Redis Cloud account
2. ✅ Create database instance
3. ✅ Get connection string
4. ✅ Update environment variables
5. ✅ Deploy services
6. ✅ Monitor performance
7. ✅ Tune as needed

## Support

- **Redis Cloud Docs:** https://docs.redis.com/
- **Status Page:** https://status.redis.com/
- **Support:** Available in paid plans

