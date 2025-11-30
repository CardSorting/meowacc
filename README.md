# Meowacc - Kawaii Meme Maker 2000

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

Transform your photos into kawaii anime cat girl memes with Y2K aesthetics! This app uses Google Gemini AI for image transformation and automatically archives generated images to Backblaze B2 storage.

## Features

- 🎨 Transform photos into anime cat girl memes
- ✨ Y2K kawaii aesthetic UI
- 🤖 Powered by Google Gemini AI
- 💾 Automatic image archiving to Backblaze B2
- 📱 Mobile-responsive design
- 🌍 Bilingual support (English/Japanese)

## Run Locally

**Prerequisites:** Node.js 18+

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env.local` file and set your API keys:
   ```bash
   # Copy the example file
   cp env.example .env.local
   
   # Then edit .env.local and add your actual API keys
   ```
   
   Or manually create `.env.local` with:
   ```bash
   GEMINI_API_KEY=your_gemini_api_key_here
   VITE_ARCHIVE_API_URL=https://api.meowacc.com/v1/archive
   ```

3. Run the app:
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:3000`

## Deploy to Cloud Run

For detailed deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md).

If you encounter issues during deployment, check [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for common problems and solutions.

### Quick Deploy

```bash
export GCP_PROJECT_ID=your-gcp-project-id
export ARCHIVE_API_URL=https://api.meowacc.com/v1/archive

./deploy.sh
```

### Set Up Custom Domain

```bash
./setup-domain.sh
```

Then configure the DNS records shown in your DNS provider. For detailed DNS setup instructions for all major providers, see [DNS_SETUP.md](DNS_SETUP.md).

## Production Configuration

This project follows industry best practices for Cloud Run deployments:

✅ **Security**: Comprehensive security headers (CSP, HSTS, XSS Protection)  
✅ **Performance**: Optimized caching, compression, and resource allocation  
✅ **Monitoring**: Health checks, structured logging, and observability  
✅ **Scalability**: Auto-scaling configuration with optimal concurrency  
✅ **Cost Optimization**: Efficient resource usage and scaling to zero  

See [PRODUCTION.md](PRODUCTION.md) for detailed production readiness information.

## Environment Variables

- `GEMINI_API_KEY`: Your Google Gemini API key (required for image generation)
- `VITE_ARCHIVE_API_URL`: Backend API endpoint for archiving images (default: `https://api.meowacc.com/v1/archive`)

## Project Structure

- `/components` - React components
- `/services` - API services (Gemini, audio, archive)
- `/utils` - Utility functions and translations

## Links

- View your app in AI Studio: https://ai.studio/apps/drive/1U44ataHuv08aHBMA93XzaEE75IiGz2yH
