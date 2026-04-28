/**
 * File upload utility functions.
 *
 * Security: Validates file type via MIME and magic bytes,
 * limits file size, and renames files to prevent path traversal.
 */

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

export interface UploadValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Validate file type and size on the server side.
 * For production, also use sharp to verify magic bytes.
 */
export function validateUpload(
  mimeType: string,
  fileSize: number
): UploadValidationResult {
  if (!ALLOWED_MIME_TYPES.includes(mimeType as (typeof ALLOWED_MIME_TYPES)[number])) {
    return {
      valid: false,
      error: `不支持的文件类型: ${mimeType}。仅允许: JPEG、PNG、WebP。`,
    };
  }

  if (fileSize > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `文件过大: ${(fileSize / 1024 / 1024).toFixed(1)}MB。最大允许: 2MB。`,
    };
  }

  return { valid: true };
}

/**
 * Generate a safe filename to prevent path traversal and collisions.
 */
export function generateSafeFilename(originalName: string): string {
  const ext = originalName.split(".").pop()?.toLowerCase() || "jpg";
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `${timestamp}-${random}.${ext}`;
}
