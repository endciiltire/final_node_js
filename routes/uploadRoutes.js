import { Router } from 'express';
import multer from 'multer';
import { protect } from '../middlewares/auth.js';
import { uploadProfilePicture } from '../controllers/uploadController.js';

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) {
      return callback(new Error('Only JPG, PNG and WEBP images are allowed'));
    }
    callback(null, true);
  }
});

/**
 * @swagger
 * tags:
 *   - name: Upload
 *     description: Profile image upload
 * /upload/profile-picture:
 *   post:
 *     tags: [Upload]
 *     summary: Upload the current user's profile picture
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [image]
 *             properties:
 *               image: { type: string, format: binary }
 *     responses:
 *       200: { description: Image uploaded }
 *       400: { description: Invalid or missing image }
 */
router.post('/profile-picture', protect, upload.single('image'), uploadProfilePicture);

export default router;
