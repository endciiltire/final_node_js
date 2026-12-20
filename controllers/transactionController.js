import mongoose from 'mongoose';
import Transaction from '../models/Transaction.js';
import asyncHandler from '../utils/asyncHandler.js';

export const createTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.create({
    ...req.body,
    user: req.user._id
  });

  res.status(201).json({ success: true, transaction });
});

export const getTransactions = asyncHandler(async (req, res) => {
  const { type, category, from, to, page = '1', limit = '20' } = req.query;
  const filter = { user: req.user._id };

  if (type && ['income', 'expense'].includes(type)) filter.type = type;
  if (category) filter.category = category;
  if (from || to) {
    filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);
  }

  const pageNumber = Math.max(Number.parseInt(page, 10) || 1, 1);
  const pageSize = Math.min(Math.max(Number.parseInt(limit, 10) || 20, 1), 100);

  const [transactions, total] = await Promise.all([
    Transaction.find(filter).sort({ date: -1 }).skip((pageNumber - 1) * pageSize).limit(pageSize),
    Transaction.countDocuments(filter)
  ]);

  res.json({
    success: true,
    count: transactions.length,
    total,
    page: pageNumber,
    pages: Math.ceil(total / pageSize),
    transactions
  });
});

export const updateTransaction = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400);
    throw new Error('Invalid transaction ID');
  }

  const transaction = await Transaction.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { $set: req.body },
    { new: true, runValidators: true }
  );

  if (!transaction) {
    res.status(404);
    throw new Error('Transaction not found');
  }

  res.json({ success: true, transaction });
});

export const deleteTransaction = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400);
    throw new Error('Invalid transaction ID');
  }

  const transaction = await Transaction.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id
  });

  if (!transaction) {
    res.status(404);
    throw new Error('Transaction not found');
  }

  res.json({ success: true, message: 'Transaction deleted successfully' });
});

export const monthlySummary = asyncHandler(async (req, res) => {
  const now = new Date();
  const year = Number(req.query.year) || now.getFullYear();
  const month = Number(req.query.month) || now.getMonth() + 1;

  if (!Number.isInteger(year) || year < 1970 || year > 9999 ||
      !Number.isInteger(month) || month < 1 || month > 12) {
    res.status(400);
    throw new Error('Provide a valid year and month (1-12)');
  }

  const start = new Date(Date.UTC(year, month - 1, 1));
  const end = new Date(Date.UTC(year, month, 1));

  const match = {
    user: req.user._id,
    date: { $gte: start, $lt: end }
  };

  const [totals, categories] = await Promise.all([
    Transaction.aggregate([
      { $match: match },
      { $group: {
        _id: '$type',
        total: { $sum: '$amount' },
        count: { $sum: 1 }
      }}
    ]),
    Transaction.aggregate([
      { $match: { ...match, type: 'expense' } },
      { $group: {
        _id: '$category',
        totalSpent: { $sum: '$amount' },
        transactions: { $sum: 1 }
      }},
      { $sort: { totalSpent: -1 } }
    ])
  ]);

  const income = totals.find((item) => item._id === 'income')?.total || 0;
  const expenses = totals.find((item) => item._id === 'expense')?.total || 0;

  res.json({
    success: true,
    period: { year, month },
    income,
    expenses,
    balance: income - expenses,
    spendingByCategory: categories
  });
});
