const Sale = require("../models/Sale");

exports.getSales = async (req, res) => {
  const { startDate, endDate, category, status } = req.query;
  let filter = {};

  if (startDate && endDate) {
    filter.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
  }
  if (category) filter.category = category;
  if (status) filter.status = status;

  const sales = await Sale.find(filter);
  res.json(sales);
};

exports.categorySummary = async (req, res) => {
  const data = await Sale.aggregate([
    { $group: { _id: "$category", total: { $sum: "$totalAmount" } } },
  ]);
  res.json(data);
};

exports.monthlyRevenue = async (req, res) => {
  const data = await Sale.aggregate([
    { $group: { _id: { $month: "$date" }, total: { $sum: "$totalAmount" } } },
  ]);
  res.json(data);
};

exports.statusSummary = async (req, res) => {
  const data = await Sale.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);
  res.json(data);
};

exports.topProducts = async (req, res) => {
  const data = await Sale.aggregate([
    { $group: { _id: "$productName", total: { $sum: "$totalAmount" } } },
    { $sort: { total: -1 } },
    { $limit: 5 },
  ]);
  res.json(data);
};
