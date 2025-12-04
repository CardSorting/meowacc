/**
 * Service to handle uploading generated content to a backend (Cloud Run -> Backblaze B2).
 * 
 * This service expects a Google Cloud Run endpoint that accepts multipart/form-data
 * and handles the Backblaze B2 API interactions securely on the server side.
 */

import { safeJsonParse, validateApiUrl } from '../utils/apiHelpers';

// Use environment variable or default to the deployed endpoint
const CLOUD_RUN_UPLOAD_URL_ENV = (import.meta.env.VITE_ARCHIVE_API_URL as string) || "https://api.meowacc.com/v1/archive";

// Validate API URL
const urlValidation = validateApiUrl(CLOUD_RUN_UPLOAD_URL_ENV);
if (!urlValidation.valid) {
  console.error('Invalid archive API URL configuration:', urlValidation.error);
  console.warn('Falling back to default archive API URL: https://api.meowacc.com/v1/archive');
}
const CLOUD_RUN_UPLOAD_URL: string = urlValidation.normalized || "https://api.meowacc.com/v1/archive";

// Response type from the archive API
interface ArchiveUploadResponse {
  success: boolean;
  fileId?: string;
  fileName?: string;
  fileSize?: number;
  contentType?: string;
  uploadTimestamp?: string;
  publicUrl?: string;
  metadata?: {
    timestamp?: string;
    client_version?: string;
    tags?: string;
  };
}

export const uploadToArchive = async (base64Image: string): Promise<ArchiveUploadResponse | null> => {
  try {
    // 1. Convert Base64 to Blob
    // base64Image should be a data URL (data:image/png;base64,...)
    if (!base64Image.startsWith('data:')) {
      throw new Error('Invalid base64 image format');
    }
    const fetchResponse = await fetch(base64Image);
    if (!fetchResponse.ok) {
      throw new Error(`Failed to convert base64 to blob: ${fetchResponse.statusText}`);
    }
    const blob = await fetchResponse.blob();

    // 2. Prepare FormData
    const formData = new FormData();
    formData.append('file', blob, `meowacc-${Date.now()}.png`);
    formData.append('timestamp', new Date().toISOString());
    formData.append('client_version', '2.0.0');
    formData.append('tags', 'meowacc,anime,y2k,generated');

    // 3. Send to Cloud Run
    // Note: This request assumes the backend handles CORS appropriately
    const response = await fetch(CLOUD_RUN_UPLOAD_URL, {
      method: 'POST',
      body: formData,
      mode: 'cors',
    });

    if (!response.ok) {
        // Try to get a better error message from the response
        let errorMessage = `Archive upload failed: ${response.status} ${response.statusText}`;
        
        const parseResult = await safeJsonParse<{ error?: string; message?: string }>(response, { logErrors: false });
        if (parseResult.success && parseResult.data) {
          const errorData = parseResult.data;
          if (errorData.error || errorData.message) {
            errorMessage = errorData.error || errorData.message || errorMessage;
          }
        } else if (parseResult.error && !parseResult.error.includes('HTML')) {
          // Only use parse error if it's not an HTML page (HTML errors are less informative)
          errorMessage = parseResult.error;
        }
        
        // We throw here to catch in the block below, but we generally 
        // don't want to block the user experience for archival failures.
        throw new Error(errorMessage);
    }

    // Parse response safely
    const parseResult = await safeJsonParse<ArchiveUploadResponse>(response, { logErrors: false });
    
    if (!parseResult.success || !parseResult.data) {
      throw new Error(parseResult.error || 'Failed to parse archive upload response');
    }
    
    const data = parseResult.data;
    console.log("✨ Successfully archived to Backblaze via Cloud Run", data);
    return data;
  } catch (error) {
    // Log warning but do not alert the user to avoid disrupting flow
    if (error instanceof Error) {
      console.warn("Background Archive Error:", error.message);
    } else {
      console.warn("Background Archive Error:", error);
    }
    return null;
  }
};

