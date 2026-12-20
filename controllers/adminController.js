import User from '../models/User.js';
import Transaction from '../models/Transaction.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getAdminOverview = asyncHandler(async (req, res) => {
  const [totalUsers, transactionStats, topSpendingCategories] = await Promise.all([
    User.countDocuments(),
    Transaction.aggregate([
      { $group: {
        _id: '$type',
        totalAmount: { $sum: '$amount' },
        count: { $sum: 1 }
      }}
    ]),
    Transaction.aggregate([
      { $match: { type: 'expense' } },
      { $group: { _id: '$category', totalSpent: { $sum: '$amount' } } },
      { $sort: { totalSpent: -1 } },
      { $limit: 5 }
    ])
  ]);

  res.json({
    success: true,
    overview: { totalUsers, transactionStats, topSpendingCategories }
  });
});
