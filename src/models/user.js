const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    name: String,
    password: { type: String, required: true },
    resetToken: String,
    role: { type: String, enum: ['member', 'admin'], default: 'member' },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

module.exports = mongoose.model('User', userSchema);
