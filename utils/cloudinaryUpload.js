import cloudinary from '../services/cloudinary.js';

export async function uploadBufferToCloudinary(buffer, filename, folder = 'company_profiles') {
  const dataUri = `data:application/octet-stream;base64,${buffer.toString('base64')}`;
  const res = await cloudinary.uploader.upload(dataUri, {
    folder,
    public_id: filename,
    overwrite: true,
  });
  return res.secure_url;
}
