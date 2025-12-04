# Multi-stage build for React/Vite app on Cloud Run
# Industry best practices for production deployments

# ============================================
# Stage 1: Dependencies
# ============================================
FROM node:18-alpine AS deps

WORKDIR /app

# Install build dependencies in a single layer
RUN apk add --no-cache --virtual .build-deps \
    libc6-compat \
    python3 \
    make \
    g++ \
    && rm -rf /var/cache/apk/*

# Copy package files (optimized layer for better caching)
COPY package.json package-lock.json* ./

# Install dependencies with npm ci for reproducible builds
# Use BuildKit cache mount for faster rebuilds
# Use npm ci with optimizations for Cloud Build
RUN --mount=type=cache,target=/root/.npm \
    --mount=type=cache,target=/app/.npm \
    npm ci --prefer-offline --no-audit --progress=false --loglevel=error \
    && npm cache clean --force || true

# ============================================
# Stage 2: Builder
# ============================================
FROM node:18-alpine AS builder

WORKDIR /app

# Copy dependencies from deps stage (optimized layer)
COPY --from=deps /app/node_modules ./node_modules

# Copy package files first for better layer caching
COPY package.json package-lock.json* ./

# Copy source code (this layer changes most frequently)
COPY . .

# Set build-time environment variables
ARG VITE_ARCHIVE_API_URL=https://api.meowacc.com/v1/archive
ENV VITE_ARCHIVE_API_URL=$VITE_ARCHIVE_API_URL
ENV NODE_ENV=production

# Gemini API Key (required for image generation)
ARG GEMINI_API_KEY
ENV GEMINI_API_KEY=$GEMINI_API_KEY

# Supabase configuration (required for authentication)
ARG VITE_SUPABASE_URL
ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ARG VITE_SUPABASE_ANON_KEY
ENV VITE_SUPABASE_ANON_KEY=$VITE_SUPABASE_ANON_KEY

# Build arguments for metadata
ARG BUILD_DATE
ARG VCS_REF
ARG VERSION=latest

# Verify API key is set (debug - shows length only)
RUN if [ -z "$GEMINI_API_KEY" ]; then \
      echo "ERROR: GEMINI_API_KEY is not set!"; \
      exit 1; \
    else \
      echo "GEMINI_API_KEY is set (length: ${#GEMINI_API_KEY})"; \
    fi

# Build the application with optimizations
# Use BuildKit cache mount for node_modules/.cache only
# Note: Don't cache dist/.vite as it conflicts with Vite's build process
RUN --mount=type=cache,target=/app/node_modules/.cache \
    npm run build

# Verify build output exists and contains required files
RUN test -d dist && test -f dist/index.html || (echo "ERROR: Build failed - dist/index.html not found" && exit 1) && \
    test -f dist/index.html && grep -q '<div id="root">' dist/index.html || (echo "ERROR: Root element missing from HTML" && exit 1) && \
    (grep -q '<script' dist/index.html || (echo "WARNING: No script tags found in built HTML" && exit 1)) && \
    echo "✅ Build verification passed: HTML, root element, and scripts present"

# ============================================
# Stage 3: Production
# ============================================
FROM nginx:1.25-alpine AS production

# Install curl for health checks and remove unnecessary packages
# Combine operations to reduce layers
RUN apk add --no-cache --virtual .runtime-deps curl \
    && rm -rf /var/cache/apk/* \
    && rm -rf /etc/nginx/conf.d/default.conf

# Copy built assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Create nginx directories and set permissions in a single layer
# Optimized for Cloud Run (minimal cache, single worker)
RUN mkdir -p \
    /var/cache/nginx/client_temp \
    /var/cache/nginx/proxy_temp \
    /var/cache/nginx/fastcgi_temp \
    /var/cache/nginx/uwsgi_temp \
    /var/cache/nginx/scgi_temp \
    /var/run/nginx \
    && touch /var/run/nginx.pid \
    && chown -R root:root \
        /usr/share/nginx/html \
        /var/cache/nginx \
        /var/log/nginx \
        /etc/nginx/conf.d \
        /var/run/nginx \
        /var/run/nginx.pid \
    && chmod -R 755 \
        /usr/share/nginx/html \
        /var/cache/nginx \
        /var/log/nginx \
        /var/run/nginx

# Remove default nginx configs we don't need
RUN rm -f /etc/nginx/conf.d/default.conf.bak 2>/dev/null || true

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
