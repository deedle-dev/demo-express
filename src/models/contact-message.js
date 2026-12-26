const mongoose = require('mongoose');

// A note a reader sends the editors from the contact form.
const contactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 120 },
  body: { type: String, required: true, maxlength: 2000 },
  sentAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('ContactMessage', contactMessageSchema);
