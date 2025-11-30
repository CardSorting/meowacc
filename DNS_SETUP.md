# DNS Setup Guide for Cloud Run Custom Domain

This guide walks you through configuring DNS records to map your custom domain (e.g., `meowacc.com`) to your Cloud Run service.

## Prerequisites

1. **Domain registered** with a DNS provider (Cloudflare, Google Domains, GoDaddy, Namecheap, etc.)
2. **Cloud Run service deployed** and accessible via its service URL
3. **Domain mapping created** in Google Cloud (see Step 1 below)

## Step 1: Create Domain Mapping in Google Cloud

Before configuring DNS, you need to create a domain mapping in Google Cloud Run:

### Option A: Using the Setup Script

```bash
export GCP_PROJECT_ID=your-gcp-project-id
export DOMAIN=meowacc.com  # Optional, defaults to meowacc.com
export SERVICE_NAME=meowacc-frontend  # Optional, defaults to meowacc-frontend
export REGION=us-central1  # Optional, defaults to us-central1

./setup-domain.sh
```

### Option B: Manual Domain Mapping

```bash
gcloud run domain-mappings create \
  --service=meowacc-frontend \
  --domain=meowacc.com \
  --region=us-central1 \
  --platform=managed \
  --project=your-gcp-project-id
```

### Verify Domain Mapping Status

```bash
gcloud run domain-mappings describe meowacc.com \
  --region=us-central1 \
  --project=your-gcp-project-id
```

This command will show you the DNS records you need to configure.

## Step 2: Get Required DNS Records

After creating the domain mapping, Google Cloud will provide you with DNS records. Get them with:

```bash
gcloud run domain-mappings describe meowacc.com \
  --region=us-central1 \
  --format='table(status.resourceRecords)'
```

You'll typically see records like:

```
NAME    TYPE  DATA
@       A     151.101.1.195
@       AAAA  2a04:4e42::195
@       CNAME ghs.googlehosted.com.
```

**Important:** Use the exact DNS records provided by Google Cloud. The values will be specific to your domain mapping.

## Step 3: Configure DNS Records

Add the DNS records to your DNS provider. The exact steps vary by provider, but the general process is the same.

### Common DNS Record Types

1. **A Record** - Maps domain to IPv4 address
2. **AAAA Record** - Maps domain to IPv6 address  
3. **CNAME Record** - Maps domain to another domain name

### DNS Provider-Specific Instructions

#### Cloudflare

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Select your domain
3. Go to **DNS** → **Records**
4. Click **Add record**
5. For each record type:

   **A Record:**
   - Type: `A`
   - Name: `@` (or leave blank for root domain)
   - IPv4 address: (value from Google Cloud)
   - Proxy status: **DNS only** (gray cloud) - Important for initial setup
   - TTL: Auto
   - Click **Save**

   **AAAA Record:**
   - Type: `AAAA`
   - Name: `@` (or leave blank)
   - IPv6 address: (value from Google Cloud)
   - Proxy status: **DNS only** (gray cloud)
   - TTL: Auto
   - Click **Save**

   **CNAME Record:**
   - Type: `CNAME`
   - Name: `@` (or leave blank)
   - Target: `ghs.googlehosted.com.` (note the trailing dot)
   - Proxy status: **DNS only** (gray cloud)
   - TTL: Auto
   - Click **Save**

**Important:** 
- Disable Cloudflare proxy (gray cloud) during initial setup
- After SSL certificate is provisioned, you can enable proxy if desired
- Cloudflare proxy may interfere with SSL certificate provisioning

#### Google Domains

1. Go to [Google Domains](https://domains.google.com)
2. Select your domain
3. Click **DNS** in the left sidebar
4. Scroll to **Custom resource records**
5. For each record:

   **A Record:**
   - Click **Add record**
   - Name: `@` (for root domain) or leave blank
   - Type: `A`
   - Data: (IPv4 address from Google Cloud)
   - TTL: 3600 (or default)
   - Click **Save**

   **AAAA Record:**
   - Click **Add record**
   - Name: `@`
   - Type: `AAAA`
   - Data: (IPv6 address from Google Cloud)
   - TTL: 3600
   - Click **Save**

   **CNAME Record:**
   - Click **Add record**
   - Name: `@`
   - Type: `CNAME`
   - Data: `ghs.googlehosted.com.` (with trailing dot)
   - TTL: 3600
   - Click **Save**

#### GoDaddy

1. Log in to [GoDaddy](https://www.godaddy.com)
2. Go to **My Products** → **DNS**
3. Scroll to **Records** section
4. Click **Add** for each record:

   **A Record:**
   - Type: `A`
   - Name: `@`
   - Value: (IPv4 address from Google Cloud)
   - TTL: 600 seconds (or default)
   - Click **Save**

   **AAAA Record:**
   - Type: `AAAA`
   - Name: `@`
   - Value: (IPv6 address from Google Cloud)
   - TTL: 600 seconds
   - Click **Save**

   **CNAME Record:**
   - Type: `CNAME`
   - Name: `@`
   - Value: `ghs.googlehosted.com.` (with trailing dot)
   - TTL: 600 seconds
   - Click **Save**

#### Namecheap

1. Log in to [Namecheap](https://www.namecheap.com)
2. Go to **Domain List** → Select your domain → **Manage**
3. Go to **Advanced DNS** tab
4. In **Host Records** section, click **Add New Record**:

   **A Record:**
   - Type: `A Record`
   - Host: `@`
   - Value: (IPv4 address from Google Cloud)
   - TTL: Automatic
   - Click **Save All Changes**

   **AAAA Record:**
   - Type: `AAAA Record`
   - Host: `@`
   - Value: (IPv6 address from Google Cloud)
   - TTL: Automatic
   - Click **Save All Changes**

   **CNAME Record:**
   - Type: `CNAME Record`
   - Host: `@`
   - Value: `ghs.googlehosted.com.` (with trailing dot)
   - TTL: Automatic
   - Click **Save All Changes**

#### Route 53 (AWS)

1. Log in to [AWS Console](https://console.aws.amazon.com)
2. Go to **Route 53** → **Hosted zones**
3. Select your domain
4. Click **Create record**:

   **A Record:**
   - Record name: Leave blank (for root domain) or enter `@`
   - Record type: `A`
   - Value: (IPv4 address from Google Cloud)
   - TTL: 300 (or default)
   - Click **Create records**

   **AAAA Record:**
   - Record name: Leave blank
   - Record type: `AAAA`
   - Value: (IPv6 address from Google Cloud)
   - TTL: 300
   - Click **Create records**

   **CNAME Record:**
   - Record name: Leave blank
   - Record type: `CNAME`
   - Value: `ghs.googlehosted.com.` (with trailing dot)
   - TTL: 300
   - Click **Create records**

## Step 4: Verify DNS Propagation

After adding DNS records, verify they're propagating:

### Check DNS Records

```bash
# Check A record
dig meowacc.com A +short

# Check AAAA record
dig meowacc.com AAAA +short

# Check CNAME record
dig meowacc.com CNAME +short

# Full DNS lookup
dig meowacc.com ANY
```

### Using nslookup

```bash
nslookup meowacc.com
```

### Online DNS Checkers

You can also use online tools:
- [DNS Checker](https://dnschecker.org/)
- [What's My DNS](https://www.whatsmydns.net/)
- [MXToolbox](https://mxtoolbox.com/DNSLookup.aspx)

**Note:** DNS propagation can take anywhere from 15 minutes to 48 hours, though it's usually much faster (15-60 minutes).

## Step 5: Monitor SSL Certificate Provisioning

Once DNS records are propagated, Google Cloud will automatically provision an SSL certificate:

### Check Certificate Status

```bash
gcloud run domain-mappings describe meowacc.com \
  --region=us-central1 \
  --project=your-gcp-project-id
```

Look for:
- `status.conditions[].status: True` - Domain mapping is active
- `status.resourceRecords[].rrdata` - DNS records (should match what you configured)
- Certificate status (will show as `ACTIVE` when ready)

### Expected Timeline

1. **DNS Propagation:** 15 minutes to 48 hours (usually 15-60 minutes)
2. **SSL Certificate Provisioning:** 15-60 minutes after DNS propagation
3. **Total Time:** Typically 30 minutes to 2 hours

## Step 6: Verify Domain is Working

Once the SSL certificate is active, test your domain:

```bash
# Test health endpoint
curl https://meowacc.com/health

# Test in browser
open https://meowacc.com
```

### Expected Results

- ✅ HTTPS connection works
- ✅ SSL certificate is valid (green lock in browser)
- ✅ Health endpoint returns `healthy`
- ✅ Website loads correctly

## Troubleshooting

### DNS Records Not Propagating

**Symptoms:**
- `dig` or `nslookup` shows old records or no records
- Domain mapping status remains `PENDING`

**Solutions:**

1. **Wait longer** - DNS propagation can take up to 48 hours
2. **Check record values** - Ensure they match exactly what Google Cloud provided
3. **Clear DNS cache:**
   ```bash
   # macOS/Linux
   sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
   
   # Windows
   ipconfig /flushdns
   ```
4. **Check with different DNS servers:**
   ```bash
   dig @8.8.8.8 meowacc.com
   dig @1.1.1.1 meowacc.com
   ```

### SSL Certificate Not Provisioning

**Symptoms:**
- Domain mapping status is `ACTIVE` but certificate is not `ACTIVE`
- Browser shows SSL errors

**Solutions:**

1. **Verify DNS propagation** - Certificate can't be provisioned until DNS is fully propagated
2. **Check DNS records are correct** - All records must match Google Cloud's requirements
3. **Wait longer** - Certificate provisioning can take 15-60 minutes after DNS propagation
4. **Check for conflicting records** - Remove any conflicting DNS records
5. **Verify domain ownership** - Ensure you have control over the domain

### Cloudflare Proxy Issues

**Problem:** Cloudflare proxy (orange cloud) can interfere with SSL certificate provisioning.

**Solution:**

1. **Disable proxy during setup:**
   - Set all DNS records to **DNS only** (gray cloud)
   - Wait for SSL certificate to be provisioned
   - Then you can enable proxy if desired

2. **If already using proxy:**
   - Temporarily disable proxy
   - Wait for certificate provisioning
   - Re-enable proxy after certificate is active

### Domain Already Mapped

**Error:**
```
Domain mapping already exists
```

**Solution:**

1. **Check existing mappings:**
   ```bash
   gcloud run domain-mappings list --region=us-central1
   ```

2. **Update existing mapping:**
   ```bash
   gcloud run domain-mappings update \
     --service=meowacc-frontend \
     --domain=meowacc.com \
     --region=us-central1
   ```

3. **Or delete and recreate:**
   ```bash
   gcloud run domain-mappings delete meowacc.com --region=us-central1
   # Then create new mapping
   ```

### Wrong DNS Record Values

**Problem:** DNS records don't match what Google Cloud expects.

**Solution:**

1. **Get current required records:**
   ```bash
   gcloud run domain-mappings describe meowacc.com \
     --region=us-central1 \
     --format='value(status.resourceRecords)'
   ```

2. **Update DNS records** in your DNS provider to match exactly

3. **Wait for propagation** and verify with `dig`

## Common DNS Record Examples

### Root Domain (meowacc.com)

```
Type    Name    Value
A       @       151.101.1.195
AAAA    @       2a04:4e42::195
CNAME   @       ghs.googlehosted.com.
```

### Subdomain (www.meowacc.com)

If you want to map `www.meowacc.com`:

1. Create a separate domain mapping:
   ```bash
   gcloud run domain-mappings create \
     --service=meowacc-frontend \
     --domain=www.meowacc.com \
     --region=us-central1
   ```

2. Add DNS records for `www` subdomain:
   ```
   Type    Name    Value
   A       www     151.101.1.195
   AAAA    www     2a04:4e42::195
   CNAME   www     ghs.googlehosted.com.
   ```

## Best Practices

1. **Use DNS only mode** during initial setup (disable proxy/CDN)
2. **Verify DNS propagation** before expecting SSL certificate
3. **Keep DNS records** matching Google Cloud's requirements exactly
4. **Monitor domain mapping status** regularly during setup
5. **Test with multiple tools** (dig, nslookup, online checkers)
6. **Document your DNS records** for future reference

## Quick Reference Commands

```bash
# Create domain mapping
gcloud run domain-mappings create \
  --service=SERVICE_NAME \
  --domain=DOMAIN \
  --region=REGION

# Check domain mapping status
gcloud run domain-mappings describe DOMAIN --region=REGION

# List all domain mappings
gcloud run domain-mappings list --region=REGION

# Get DNS records
gcloud run domain-mappings describe DOMAIN \
  --region=REGION \
  --format='table(status.resourceRecords)'

# Check DNS propagation
dig DOMAIN A
dig DOMAIN AAAA
dig DOMAIN CNAME

# Test domain
curl https://DOMAIN/health
```

## Additional Resources

- [Cloud Run Domain Mapping Documentation](https://cloud.google.com/run/docs/mapping-custom-domains)
- [DNS Propagation Checker](https://dnschecker.org/)
- [Google Cloud DNS Documentation](https://cloud.google.com/dns/docs)

