# Production Readiness Guide

This document outlines the production-ready configurations and best practices implemented for the Meowacc Frontend on Cloud Run.

## 🏗️ Architecture Overview

### Multi-Stage Docker Build
- **Stage 1 (deps)**: Dependency installation with caching
- **Stage 2 (builder)**: Application build with optimized settings
- **Stage 3 (production)**: Minimal nginx alpine image with built assets

### Container Optimizations
- ✅ Alpine Linux for minimal image size
- ✅ Non-root user execution
- ✅ Multi-stage builds to reduce final image size
- ✅ Build cache optimization
- ✅ Health check configuration

## 🔒 Security Best Practices

### Security Headers Implemented
1. **Content Security Policy (CSP)** - Prevents XSS attacks
2. **X-Frame-Options** - Prevents clickjacking
3. **X-Content-Type-Options** - Prevents MIME type sniffing
4. **Strict-Transport-Security (HSTS)** - Forces HTTPS
5. **Referrer-Policy** - Controls referrer information
6. **Permissions-Policy** - Restricts browser features

### Container Security
- Non-root user execution
- Minimal base image (nginx:alpine)
- No unnecessary packages
- Security scanning recommended

## ⚡ Performance Optimizations

### Compression
- **Gzip compression** enabled with level 6
- Compresses text-based assets (HTML, CSS, JS, JSON)
- Configurable compression levels

### Caching Strategy
- **Static assets**: 1 year cache with immutable flag
- **HTML files**: 5 minutes cache with must-revalidate
- **API responses**: No cache
- **ETags**: Automatic ETag generation by nginx

### Resource Optimization
- Optimized client buffer sizes
- Connection limits per IP
- Request rate limiting
- Keepalive connections

## 🏥 Health Checks

### Implemented Health Endpoints
1. **`/health`** - Basic health check (returns "healthy")
2. **`/ready`** - Readiness check with timestamp (JSON)
3. **`/live`** - Liveness check (JSON)

### Health Check Configuration
```yaml
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3
CMD curl -f http://localhost:8080/health || exit 1
```

## 📊 Monitoring & Observability

### Structured Logging
- Access logs in combined format
- Error logs with warning level
- Structured JSON responses for health checks

### Metrics to Monitor
1. **Request latency** - Response times
2. **Error rates** - 4xx/5xx responses
3. **Throughput** - Requests per second
4. **Instance count** - Auto-scaling metrics
5. **Memory usage** - Container resource usage
6. **Cold start times** - Time to first request

### Recommended Alerts
- Error rate > 1%
- P95 latency > 1s
- Memory usage > 80%
- Failed health checks

## 🚀 Cloud Run Best Practices

### Resource Configuration
- **Memory**: 512Mi (optimized for static file serving)
- **CPU**: 1 vCPU
- **Concurrency**: 80 requests per instance
- **Timeout**: 300s (5 minutes)
- **Min Instances**: 0 (cost-optimized)
- **Max Instances**: 10 (scalable)

### Execution Environment
- **Generation 2** - Latest Cloud Run runtime
- **CPU Throttling** - Enabled for cost optimization

### Deployment Strategy
- Blue-green deployments via Cloud Run
- Versioned image tags
- Rollback capability

## 🔄 CI/CD Pipeline

### Cloud Build Optimizations
- Build caching for faster builds
- Parallel image pushes
- Optimized machine types
- Build timeout management

### Deployment Flow
1. Code commit triggers build
2. Docker image build with cache
3. Image push to Container Registry
4. Cloud Run deployment
5. Health check verification

## 📈 Scaling Configuration

### Auto-Scaling Settings
- **Min Instances**: 0 (scales to zero when idle)
- **Max Instances**: 10 (handles traffic spikes)
- **Concurrency**: 80 (optimal for static content)

### Scaling Recommendations
- Monitor traffic patterns
- Adjust min instances for consistent traffic
- Increase max instances for predictable spikes
- Consider regional deployments for global users

## 💰 Cost Optimization

### Current Configuration
- Scales to zero when idle (no costs)
- CPU throttling enabled
- Efficient resource allocation

### Cost Monitoring
- Monitor Cloud Run billing metrics
- Track request counts
- Monitor instance hours
- Review memory usage patterns

## 🔧 Configuration Management

### Environment Variables
- `VITE_ARCHIVE_API_URL`: Backend API endpoint
- Set via Cloud Run service configuration
- Supports different environments

### Build Arguments
- `BUILD_DATE`: Build timestamp
- `VCS_REF`: Git commit SHA
- `VERSION`: Version tag

## ✅ Production Checklist

Before deploying to production:

- [ ] Review and adjust CSP headers for your use case
- [ ] Configure domain and SSL certificates
- [ ] Set up monitoring and alerts
- [ ] Test health endpoints
- [ ] Verify CORS configuration
- [ ] Review security headers
- [ ] Test auto-scaling behavior
- [ ] Configure backup/restore procedures
- [ ] Set up log aggregation
- [ ] Review and update resource limits
- [ ] Test rollback procedures
- [ ] Document runbooks

## 🐛 Troubleshooting

### Common Issues

**Cold Start Delays**
- Solution: Set min-instances > 0 for critical services
- Monitor cold start metrics

**Memory Issues**
- Solution: Increase memory allocation or optimize bundle size
- Review nginx worker processes

**High Latency**
- Solution: Enable CDN or increase instance count
- Review compression settings

**Health Check Failures**
- Solution: Verify health endpoint is accessible
- Check nginx configuration

## 📚 Additional Resources

- [Cloud Run Best Practices](https://cloud.google.com/run/docs/tips)
- [Nginx Performance Tuning](https://nginx.org/en/docs/http/ngx_http_core_module.html)
- [OWASP Security Headers](https://owasp.org/www-project-secure-headers/)
- [React Production Build Optimization](https://react.dev/learn/start-a-new-react-project)

