import { Router } from 'express';
import {
  createTransaction, getTransactions, updateTransaction,
  deleteTransaction, monthlySummary
} from '../controllers/transactionController.js';
import { protect } from '../middlewares/auth.js';
import validate from '../middlewares/validate.js';
import { transactionSchema, updateTransactionSchema } from '../validators/transactionValidator.js';

const router = Router();

router.use(protect);

/**
 * @swagger
 * tags:
 *   - name: Transactions
 *     description: Manage the authenticated user's transactions
 */

/**
 * @swagger
 * /transactions:
 *   post:
 *     tags: [Transactions]
 *     summary: Create a transaction
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, amount, type, category]
 *             properties:
 *               title: { type: string, example: Groceries }
 *               amount: { type: number, example: 50 }
 *               type: { type: string, enum: [income, expense] }
 *               category: { type: string, example: Food }
 *               date: { type: string, format: date, example: '2025-05-27' }
 *     responses:
 *       201: { description: Transaction created }
 *       400: { description: Validation error }
 *   get:
 *     tags: [Transactions]
 *     summary: List the user's transactions
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: type
 *         schema: { type: string, enum: [income, expense] }
 *       - in: query
 *         name: category
 *         schema: { type: string }
 *       - in: query
 *         name: from
 *         schema: { type: string, format: date }
 *       - in: query
 *         name: to
 *         schema: { type: string, format: date }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *     responses:
 *       200: { description: Transaction list }
 */
router.route('/')
  .post(validate(transactionSchema), createTransaction)
  .get(getTransactions);

/**
 * @swagger
 * /transactions/monthly-summary:
 *   get:
 *     tags: [Transactions]
 *     summary: Get monthly income, expenses and spending by category
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: year
 *         schema: { type: integer, example: 2025 }
 *       - in: query
 *         name: month
 *         schema: { type: integer, minimum: 1, maximum: 12, example: 5 }
 *     responses:
 *       200: { description: Monthly summary }
 */
router.get('/monthly-summary', monthlySummary);

/**
 * @swagger
 * /transactions/{id}:
 *   put:
 *     tags: [Transactions]
 *     summary: Update one of the user's transactions
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               amount: { type: number }
 *               type: { type: string, enum: [income, expense] }
 *               category: { type: string }
 *               date: { type: string, format: date }
 *     responses:
 *       200: { description: Transaction updated }
 *       404: { description: Transaction not found }
 *   delete:
 *     tags: [Transactions]
 *     summary: Delete one of the user's transactions
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Transaction deleted }
 *       404: { description: Transaction not found }
 */
router.route('/:id')
  .put(validate(updateTransactionSchema), updateTransaction)
  .delete(deleteTransaction);

export default router;
