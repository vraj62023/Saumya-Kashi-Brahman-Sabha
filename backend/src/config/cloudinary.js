import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

const isCloudinaryConfigured = 
  process.env.CLOUDINARY_CLOUD_NAME && 
  process.env.CLOUDINARY_API_KEY && 
  process.env.CLOUDINARY_API_SECRET;

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  console.log('[CLOUDINARY] Cloudinary has been configured for cloud storage.');
} else {
  console.log('[CLOUDINARY] Missing credentials in environment. Falling back to direct database Base64 storage.');
}

/**
 * Uploads a base64 encoded image string to Cloudinary, or falls back to returning the base64 string.
 * @param {string} base64Str - The image string (e.g. data:image/png;base64,...)
 * @param {string} folder - The folder destination on Cloudinary (e.g. 'devotees', 'events')
 * @returns {Promise<string>} - The secure url from Cloudinary, or the original base64 string.
 */
export const uploadImage = async (base64Str, folder = 'temple') => {
  if (!base64Str) return '';
  
  // If it's already a URL (e.g., loaded from database seed or previously uploaded), return as-is
  if (!base64Str.startsWith('data:image')) {
    return base64Str;
  }

  if (!isCloudinaryConfigured) {
    return base64Str;
  }

  try {
    const result = await cloudinary.uploader.upload(base64Str, {
      folder: `uttarkashi_mandir/${folder}`,
      resource_type: 'image'
    });
    console.log(`[CLOUDINARY] Successfully uploaded image to cloud: ${result.secure_url}`);
    return result.secure_url;
  } catch (error) {
    console.error('[CLOUDINARY] Upload error, falling back to Base64:', error.message);
    return base64Str;
  }
};

export default uploadImage;
