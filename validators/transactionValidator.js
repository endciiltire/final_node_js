import { z } from 'zod';

export const transactionSchema = z.object({
  title: z.string().trim().min(1).max(120),
  amount: z.coerce.number().positive(),
  type: z.enum(['income', 'expense']),
  category: z.string().trim().min(1).max(60),
  date: z.coerce.date().optional()
});

export const updateTransactionSchema = transactionSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: 'Provide at least one field to update' }
);
