import Category from '../models/Category.js';
import asyncHandler from '../utils/asyncHandler.js';

const DEFAULT_CATEGORIES = [
  { name: 'Food', type: 'expense' },
  { name: 'Transport', type: 'expense' },
  { name: 'Housing', type: 'expense' },
  { name: 'Utilities', type: 'expense' },
  { name: 'Health', type: 'expense' },
  { name: 'Education', type: 'expense' },
  { name: 'Shopping', type: 'expense' },
  { name: 'Entertainment', type: 'expense' },
  { name: 'Salary', type: 'income' },
  { name: 'Business', type: 'income' },
  { name: 'Investment', type: 'income' },
  { name: 'Other', type: 'both' }
];

export const getCategories = asyncHandler(async (req, res) => {
  let defaults = await Category.find({ isDefault: true }).sort({ name: 1 });

  if (defaults.length === 0) {
    await Category.insertMany(DEFAULT_CATEGORIES.map((item) => ({
      ...item, isDefault: true, user: null
    })));
    defaults = await Category.find({ isDefault: true }).sort({ name: 1 });
  }

  const custom = await Category.find({ user: req.user._id }).sort({ name: 1 });

  res.json({ success: true, categories: [...defaults, ...custom] });
});
