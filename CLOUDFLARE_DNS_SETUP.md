# Cloudflare DNS Setup Guide for Cloud Run

This guide provides step-by-step instructions for setting up `meowacc.com` with Cloudflare DNS for Google Cloud Run.

## Prerequisites

- Domain `meowacc.com` registered and managed in Cloudflare
- Cloud Run service deployed and running
- Access to Cloudflare dashboard

## Step 1: Verify Domain Ownership

Before creating a domain mapping, Google Cloud needs to verify you own the domain.

### 1.1 Get Verification TXT Record

1. **Open Google Cloud Console:**
   - Go to: https://console.cloud.google.com/run/domains?project=eggplays
   - Or navigate: Cloud Run → Domain mappings → Verify Domain

2. **Start Verification:**
   - Click "VERIFY DOMAIN" or "Add Mapping"
   - Enter: `meowacc.com`
   - Click "Verify"

3. **Copy the TXT Record:**
   - Google will show a TXT record like:
     ```
     Name: @ (or meowacc.com)
     Type: TXT
     Value: google-site-verification=xxxxxxxxxxxxxxxxxxxxx
     ```

### 1.2 Add TXT Record in Cloudflare

1. **Log in to Cloudflare:**
   - Go to: https://dash.cloudflare.com
   - Select your domain: `meowacc.com`

2. **Navigate to DNS:**
   - Click **DNS** in the left sidebar
   - You'll see the **Records** section

3. **Add TXT Record:**
   - Click **Add record**
   - Configure:
     - **Type:** `TXT`
     - **Name:** `@` (for root domain) or leave blank
     - **Content:** `google-site-verification=xxxxxxxxxxxxxxxxxxxxx` (the full value from Google)
     - **Proxy status:** **DNS only** (gray cloud) - Important!
     - **TTL:** Auto
   - Click **Save**

4. **Wait for Verification:**
   - DNS propagation: 1-5 minutes typically
   - Google verification: 5-15 minutes after DNS propagates
   - Check status in Google Cloud Console

### 1.3 Verify Domain Status

Check if verification is complete:

```bash
# Check if domain is verified
gcloud beta run domain-mappings list --region=us-central1 --project=eggplays
```

Or check in Google Cloud Console - the domain should show as "Verified".

## Step 2: Create Domain Mapping

Once the domain is verified, create the domain mapping:

```bash
cd /Users/bozoegg/Desktop/kawaii-meme-maker-2000
export GCP_PROJECT_ID=eggplays
./setup-dns.sh
```

Or manually:

```bash
gcloud beta run domain-mappings create \
  --service=meowacc-frontend \
  --domain=meowacc.com \
  --region=us-central1 \
  --project=eggplays
```

## Step 3: Get DNS Records from Google Cloud

After creating the domain mapping, Google Cloud will provide DNS records:

```bash
gcloud beta run domain-mappings describe meowacc.com \
  --region=us-central1 \
  --project=eggplays \
  --format='table(status.resourceRecords)'
```

You'll typically see:
- **A Record** (IPv4 address)
- **AAAA Record** (IPv6 address)
- **CNAME Record** (points to `ghs.googlehosted.com.`)

Example output:
```
NAME    TYPE   DATA
@       A      151.101.1.195
@       AAAA   2a04:4e42::195
@       CNAME  ghs.googlehosted.com.
```

## Step 4: Add DNS Records in Cloudflare

### 4.1 Important: Disable Cloudflare Proxy

⚠️ **CRITICAL:** During initial setup, you MUST disable Cloudflare proxy (gray cloud) for all records. The proxy can interfere with SSL certificate provisioning.

### 4.2 Add A Record (IPv4)

1. In Cloudflare DNS settings, click **Add record**

2. Configure:
   - **Type:** `A`
   - **Name:** `@` (for root domain) or leave blank
   - **IPv4 address:** (the IPv4 address from Google Cloud, e.g., `151.101.1.195`)
   - **Proxy status:** **DNS only** (gray cloud) ⚠️ Important!
   - **TTL:** Auto
   
3. Click **Save**

### 4.3 Add AAAA Record (IPv6)

1. Click **Add record** again

2. Configure:
   - **Type:** `AAAA`
   - **Name:** `@` (for root domain) or leave blank
   - **IPv6 address:** (the IPv6 address from Google Cloud, e.g., `2a04:4e42::195`)
   - **Proxy status:** **DNS only** (gray cloud) ⚠️ Important!
   - **TTL:** Auto
   
3. Click **Save**

### 4.4 Add CNAME Record

1. Click **Add record** again

2. Configure:
   - **Type:** `CNAME`
   - **Name:** `@` (for root domain) or leave blank
   - **Target:** `ghs.googlehosted.com.` (note the trailing dot `.`)
   - **Proxy status:** **DNS only** (gray cloud) ⚠️ Important!
   - **TTL:** Auto
   
3. Click **Save**

### 4.5 Final DNS Records in Cloudflare

Your Cloudflare DNS should look like this:

```
Type    Name    Content                          Proxy
TXT     @       google-site-verification=xxx     DNS only
A       @       151.101.1.195                   DNS only
AAAA    @       2a04:4e42::195                 DNS only
CNAME   @       ghs.googlehosted.com.           DNS only
```

**Note:** You can remove the TXT verification record after verification is complete, but it's harmless to leave it.

## Step 5: Verify DNS Propagation

After adding the records, verify they're propagating:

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

Or use online tools:
- https://dnschecker.org/
- https://www.whatsmydns.net/

**Expected timeline:** 15 minutes to 48 hours (usually 15-60 minutes)

## Step 6: Monitor SSL Certificate Provisioning

Once DNS is propagated, Google Cloud will automatically provision an SSL certificate:

```bash
# Check domain mapping status
gcloud beta run domain-mappings describe meowacc.com \
  --region=us-central1 \
  --project=eggplays
```

Look for:
- Domain mapping status: `ACTIVE`
- Certificate status: `ACTIVE` (may take 15-60 minutes)

## Step 7: Enable Cloudflare Proxy (Optional)

⚠️ **Wait until SSL certificate is ACTIVE before enabling proxy!**

After the SSL certificate is provisioned and working:

1. Go to Cloudflare DNS settings
2. For each record (A, AAAA, CNAME), click the gray cloud to make it orange
3. This enables Cloudflare's CDN and DDoS protection

**Benefits of enabling proxy:**
- DDoS protection
- CDN caching
- Additional security features

**Note:** Some Cloudflare features may need adjustment when using with Cloud Run.

## Troubleshooting

### DNS Not Propagating

**Symptoms:**
- `dig` shows old records or no records
- Domain mapping status remains `PENDING`

**Solutions:**

1. **Verify records in Cloudflare:**
   - Check that all records are set to **DNS only** (gray cloud)
   - Ensure values match exactly what Google Cloud provided

2. **Clear DNS cache:**
   ```bash
   # macOS
   sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
   
   # Check with different DNS servers
   dig @8.8.8.8 meowacc.com
   dig @1.1.1.1 meowacc.com
   ```

3. **Wait longer** - DNS propagation can take up to 48 hours

### SSL Certificate Not Provisioning

**Symptoms:**
- Domain mapping is `ACTIVE` but certificate is not `ACTIVE`
- Browser shows SSL errors

**Solutions:**

1. **Verify DNS propagation** - Certificate can't be provisioned until DNS is fully propagated
2. **Check Cloudflare proxy is disabled** - Orange cloud can interfere with certificate provisioning
3. **Wait longer** - Certificate provisioning takes 15-60 minutes after DNS propagation
4. **Verify all DNS records are correct** - All three records (A, AAAA, CNAME) must be present

### Cloudflare Proxy Interfering

**Problem:** Orange cloud (proxy enabled) can prevent SSL certificate provisioning.

**Solution:**
1. Disable proxy (gray cloud) for all records
2. Wait for SSL certificate to be provisioned
3. Verify domain works with HTTPS
4. Then enable proxy if desired

### Domain Verification Failed

**Problem:** Domain verification TXT record not working.

**Solutions:**

1. **Verify TXT record in Cloudflare:**
   - Check the record exists
   - Ensure it's set to **DNS only** (gray cloud)
   - Verify the value matches exactly (including `google-site-verification=`)

2. **Check DNS propagation:**
   ```bash
   dig meowacc.com TXT
   ```

3. **Wait longer** - Verification can take 5-15 minutes after DNS propagates

4. **Try alternative verification method:**
   - Use Google Search Console instead
   - Or use HTML file upload method

## Quick Reference Commands

```bash
# Check domain mapping status
gcloud beta run domain-mappings describe meowacc.com \
  --region=us-central1 \
  --project=eggplays

# Get DNS records
gcloud beta run domain-mappings describe meowacc.com \
  --region=us-central1 \
  --project=eggplays \
  --format='table(status.resourceRecords)'

# Check DNS propagation
dig meowacc.com A
dig meowacc.com AAAA
dig meowacc.com CNAME
dig meowacc.com TXT

# Test domain
curl https://meowacc.com/health
```

## Summary Checklist

- [ ] Domain verified in Google Cloud (TXT record added to Cloudflare)
- [ ] Domain mapping created in Google Cloud
- [ ] A record added to Cloudflare (DNS only - gray cloud)
- [ ] AAAA record added to Cloudflare (DNS only - gray cloud)
- [ ] CNAME record added to Cloudflare (DNS only - gray cloud)
- [ ] DNS records propagated (verified with `dig`)
- [ ] SSL certificate provisioned (status: ACTIVE)
- [ ] Domain accessible via HTTPS
- [ ] (Optional) Cloudflare proxy enabled after SSL is working

## Need Help?

If you encounter issues:
1. Check Cloudflare DNS records are correct
2. Verify all records are set to "DNS only" (gray cloud)
3. Check DNS propagation with `dig` or online tools
4. Review the troubleshooting section above
5. Check Google Cloud Console for domain mapping status

