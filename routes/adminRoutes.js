import { Router } from 'express';
import { protect } from '../middlewares/auth.js';
import { authorize } from '../middlewares/authorize.js';
import { getAdminOverview } from '../controllers/adminController.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Admin
 *     description: Admin-only overview
 * /admin/overview:
 *   get:
 *     tags: [Admin]
 *     summary: Get platform overview (admin only)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Admin overview }
 *       403: { description: Admin role required }
 */
router.get('/overview', protect, authorize('admin'), getAdminOverview);

export default router;
