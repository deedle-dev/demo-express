const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    body: String,
    published: { type: Boolean, default: false },
    price: { type: mongoose.Schema.Types.Decimal128, default: 0 },
    views: { type: Number, default: 0 },
    links: [String],
    tags: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Tag' }],
  },
  { timestamps: true },
);

module.exports = mongoose.model('Post', postSchema);
