/**
 * Image Compression Utilities
 * 
 * Compresses images before sending to backend to reduce payload size
 * and improve upload/processing performance.
 */

interface CompressionOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number; // 0-1 for JPEG
  format?: 'jpeg' | 'webp';
  maxSizeKB?: number; // Target max size in KB
}

/**
 * Compress a base64 image data URL
 * @param dataUrl Base64 data URL (data:image/...)
 * @param options Compression options
 * @returns Compressed base64 data URL
 */
export async function compressImage(
  dataUrl: string,
  options: CompressionOptions = {}
): Promise<string> {
  const {
    maxWidth = 2048,
    maxHeight = 2048,
    quality = 0.85,
    format = 'jpeg',
    maxSizeKB = 500, // Target 500KB
  } = options;

  return new Promise((resolve, reject) => {
    const img = new Image();
    
    img.onload = () => {
      try {
        // Calculate new dimensions while maintaining aspect ratio
        let width = img.width;
        let height = img.height;
        
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        
        // Create canvas for compression
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }
        
        // Draw image to canvas (this applies resizing)
        ctx.drawImage(img, 0, 0, width, height);
        
        // Convert to blob with compression
        const mimeType = format === 'webp' ? 'image/webp' : 'image/jpeg';
        let currentQuality = quality;
        
        const tryCompress = (): void => {
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                reject(new Error('Failed to compress image'));
                return;
              }
              
              const sizeKB = blob.size / 1024;
              
              // If still too large and we can reduce quality more, try again
              if (sizeKB > maxSizeKB && currentQuality > 0.3) {
                currentQuality = Math.max(0.3, currentQuality - 0.1);
                tryCompress();
                return;
              }
              
              // Convert blob to data URL
              const reader = new FileReader();
              reader.onloadend = () => {
                resolve(reader.result as string);
              };
              reader.onerror = () => {
                reject(new Error('Failed to read compressed image'));
              };
              reader.readAsDataURL(blob);
            },
            mimeType,
            currentQuality
          );
        };
        
        tryCompress();
      } catch (error) {
        reject(error);
      }
    };
    
    img.onerror = () => {
      reject(new Error('Failed to load image'));
    };
    
    img.src = dataUrl;
  });
}

/**
 * Get image size in KB from base64 data URL
 */
export function getImageSizeKB(dataUrl: string): number {
  // Remove data URL prefix to get base64 string
  const base64 = dataUrl.split(',')[1];
  if (!base64) return 0;
  
  // Base64 encoding increases size by ~33%, so we calculate actual size
  const sizeBytes = (base64.length * 3) / 4;
  return sizeBytes / 1024;
}

/**
 * Check if image needs compression
 */
export function needsCompression(dataUrl: string, maxSizeKB: number = 500): boolean {
  return getImageSizeKB(dataUrl) > maxSizeKB;
}

/**
 * Clean base64 string (remove data URL prefix)
 */
export function cleanBase64(dataUrl: string): string {
  return dataUrl.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
}

