const mongoose = require('mongoose');

const revisionSchema = new mongoose.Schema(
  {
    post: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true, index: true },
    body: String,
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

module.exports = mongoose.model('Revision', revisionSchema);
