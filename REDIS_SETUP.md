# Redis Setup Guide

## Quick Start

### Option 1: Upstash (Recommended for Serverless)

**Best for:** Cloud Run / Serverless environments

1. Sign up at https://upstash.com/
2. Create a Redis database
3. Choose region closest to your Cloud Run region
4. Copy the REST URL and token
5. Update environment variables:

```bash
# For ioredis (if using direct connection)
REDIS_URL=rediss://default:token@host:port

# Or use Upstash REST API (serverless-friendly)
UPSTASH_REDIS_REST_URL=https://host.upstash.io
UPSTASH_REDIS_REST_TOKEN=your_token
```

**Benefits:**
- Serverless-friendly (no connection management)
- Free tier: 10,000 commands/day
- Auto-scaling
- Global replication

### Option 2: Redis Cloud ⭐ **Optimized Implementation**

**Best for:** Production workloads

1. Sign up at https://redis.com/try-free/
2. Create a database:
   - Name: `meowacc-production`
   - Region: Choose closest to Cloud Run
   - Plan: Free tier (30MB) for dev, paid for production
3. Get connection string (use `rediss://` for TLS)
4. Update environment variables:

```bash
# Redis Cloud with TLS (recommended)
REDIS_URL=rediss://default:password@host:port

# Or explicitly mark as Redis Cloud
REDIS_CLOUD=true
REDIS_URL=rediss://default:password@host:port
```

**Benefits:**
- ✅ Managed Redis with high availability
- ✅ Automatic backups and monitoring
- ✅ TLS/SSL encryption (rediss://)
- ✅ **Optimized connection pooling** (auto-pipelining)
- ✅ **Lua scripts for atomic operations**
- ✅ **Enhanced retry strategy** (5 attempts)
- ✅ Global replication available

**See `REDIS_CLOUD_OPTIMIZATION.md` for detailed setup and optimizations.**

### Option 3: Google Cloud Memorystore

**Best for:** GCP-native deployments

1. Create Memorystore instance in GCP Console
2. Get connection details
3. Update environment variables:

```bash
REDIS_HOST=10.x.x.x
REDIS_PORT=6379
REDIS_PASSWORD=your_password
```

**Benefits:**
- Integrated with GCP
- VPC-native
- High availability
- Automatic backups

### Option 4: Self-Hosted (Development Only)

**Not recommended for production**

```bash
# Docker
docker run -d -p 6379:6379 redis:7-alpine

# Local
REDIS_URL=redis://localhost:6379
```

## Environment Variables

### Backend (meowacc)

```bash
# Redis URL (full connection string)
REDIS_URL=redis://:password@host:port

# Or separate components
REDIS_HOST=your-redis-host
REDIS_PORT=6379
REDIS_PASSWORD=your-password
REDIS_DB=0

# For TLS
REDIS_TLS=true
```

### Worker (meowacc-worker)

```bash
# Same as backend
REDIS_URL=redis://:password@host:port
```

## Connection String Formats

### Standard Connection
```
redis://:password@host:port/db
```

### TLS Connection
```
rediss://:password@host:port/db
```

### With Username
```
redis://username:password@host:port/db
```

## Testing Connection

```typescript
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL!);

redis.on('ready', () => {
  console.log('✅ Redis connected');
  
  // Test operations
  redis.set('test', 'value', 'EX', 60);
  redis.get('test').then(value => {
    console.log('Test value:', value);
  });
});

redis.on('error', (err) => {
  console.error('❌ Redis error:', err);
});
```

## Security Checklist

- [ ] Use strong password
- [ ] Enable TLS/SSL encryption
- [ ] Restrict network access (firewall/VPC)
- [ ] Use key namespacing (`meowacc:` prefix)
- [ ] Set appropriate TTL on all keys
- [ ] Monitor access logs
- [ ] Rotate passwords regularly

## Monitoring

### Key Metrics

- **Memory usage**: Should stay under 80% of limit
- **Commands per second**: Monitor for spikes
- **Connection count**: Should be stable
- **Error rate**: Should be < 1%
- **Latency**: P95 should be < 10ms

### Commands

```bash
# Check memory
redis-cli INFO memory

# Check stats
redis-cli INFO stats

# Monitor commands
redis-cli MONITOR

# Check slow commands
redis-cli SLOWLOG GET 10
```

## Troubleshooting

### Connection Refused
- Check firewall rules
- Verify host and port
- Check Redis is running

### Authentication Failed
- Verify password
- Check username if using ACL

### Timeout Errors
- Check network latency
- Increase `connectTimeout`
- Check Redis server load

### Memory Issues
- Set appropriate TTL
- Use eviction policy
- Monitor memory usage
- Clean up old keys

## Best Practices Applied

✅ Connection pooling with singleton pattern
✅ Exponential backoff retry strategy
✅ Graceful error handling
✅ Key namespacing (`meowacc:` prefix)
✅ TTL on all cache entries
✅ Pipeline for batch operations
✅ Graceful shutdown handling
✅ Serverless-friendly connection management

