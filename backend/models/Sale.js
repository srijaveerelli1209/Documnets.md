const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({
  productName: String,
  category: String,
  price: Number,
  quantity: Number,
  totalAmount: Number,
  status: String,
  date: Date,
});

module.exports = mongoose.model("Sale", saleSchema);
