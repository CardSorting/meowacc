# Multi-stage build for React/Vite app on Cloud Run
# Industry best practices for production deployments

# ============================================
# Stage 1: Dependencies
# ============================================
FROM node:18-alpine AS deps

WORKDIR /app

# Install build dependencies
RUN apk add --no-cache libc6-compat python3 make g++

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies with npm ci for reproducible builds
RUN npm ci

# ============================================
# Stage 2: Builder
# ============================================
FROM node:18-alpine AS builder

WORKDIR /app

# Copy dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy source code
COPY . .

# Set build-time environment variables
ARG VITE_ARCHIVE_API_URL=https://api.meowacc.com/v1/archive
ENV VITE_ARCHIVE_API_URL=$VITE_ARCHIVE_API_URL

# Gemini API Key (required for image generation)
ARG GEMINI_API_KEY
ENV GEMINI_API_KEY=$GEMINI_API_KEY

# Build arguments for metadata
ARG BUILD_DATE
ARG VCS_REF
ARG VERSION=latest

# Verify API key is set (debug - shows length only)
RUN if [ -z "$GEMINI_API_KEY" ]; then echo "ERROR: GEMINI_API_KEY is not set!"; exit 1; else echo "GEMINI_API_KEY is set (length: ${#GEMINI_API_KEY})"; fi

# Build the application
RUN npm run build

# ============================================
# Stage 3: Production
# ============================================
FROM nginx:1.25-alpine AS production

# Install curl for health checks
RUN apk add --no-cache curl

# Copy built assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Create nginx cache directories
RUN mkdir -p /var/cache/nginx/client_temp \
    /var/cache/nginx/proxy_temp \
    /var/cache/nginx/fastcgi_temp \
    /var/cache/nginx/uwsgi_temp \
    /var/cache/nginx/scgi_temp

# Set proper permissions (running as root for Cloud Run, but set permissions anyway)
RUN chown -R root:root /usr/share/nginx/html \
    && chown -R root:root /var/cache/nginx \
    && chown -R root:root /var/log/nginx \
    && chown -R root:root /etc/nginx/conf.d \
    && chmod -R 755 /usr/share/nginx/html \
    && chmod -R 755 /var/cache/nginx \
    && chmod -R 755 /var/log/nginx

# Create nginx pid directory and set permissions
RUN mkdir -p /var/run/nginx \
    && touch /var/run/nginx.pid \
    && chown -R root:root /var/run/nginx \
    && chown -R root:root /var/run/nginx.pid \
    && chmod -R 755 /var/run/nginx

# Note: Running as root is required for Cloud Run to bind to port 8080
# Cloud Run will drop privileges after binding
# USER nginx

# Health check script
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8080/health || exit 1

# Expose port 8080 (Cloud Run requirement)
EXPOSE 8080

# Use nginx in foreground mode for Cloud Run
CMD ["nginx", "-g", "daemon off;"]

# Build metadata labels
LABEL org.opencontainers.image.created="${BUILD_DATE}" \
      org.opencontainers.image.title="Meowacc Frontend" \
      org.opencontainers.image.description="Kawaii Meme Maker 2000 - React Frontend" \
      org.opencontainers.image.version="${VERSION}" \
      org.opencontainers.image.revision="${VCS_REF}" \
      org.opencontainers.image.vendor="Meowacc"
