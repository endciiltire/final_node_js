import { Router } from 'express';
import { getCategories } from '../controllers/categoryController.js';
import { protect } from '../middlewares/auth.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Categories
 *     description: Predefined and user-specific categories
 * /categories:
 *   get:
 *     tags: [Categories]
 *     summary: List available categories
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Category list }
 *       401: { description: Unauthorized }
 */
router.get('/', protect, getCategories);

export default router;
