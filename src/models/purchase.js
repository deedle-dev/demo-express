const mongoose = require('mongoose');

// A post for sale that a reader bought.
const purchaseSchema = new mongoose.Schema(
  {
    // Each purchase takes the next number.
    number: { type: Number, required: true, unique: true },
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    post: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true },
    paid: { type: mongoose.Schema.Types.Decimal128, required: true },
    // The key in the receipt's link.
    receipt: { type: String, required: true, unique: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

module.exports = mongoose.model('Purchase', purchaseSchema);
