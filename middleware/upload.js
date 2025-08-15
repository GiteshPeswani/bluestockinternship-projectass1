import multer from 'multer';
const storage = multer.memoryStorage(); // keeps file in memory for direct upload to Cloudinary
export const upload = multer({ storage });
