const express = require('express');
const ContactMessage = require('../models/contact-message');
const { requireLogin, asyncHandler } = require('../middleware/auth');

const router = express.Router();


// The contact form.
router.post('/', asyncHandler(async (req, res) => {
  await ContactMessage.create({ name: String(req.body.name).slice(0, 120), body: String(req.body.body).slice(0, 2000) });
  res.status(201).json({ sent: true });
}));

// The editors' inbox, newest first.
router.get('/inbox', requireLogin, asyncHandler(async (req, res) => {
  res.json(await ContactMessage.find().sort({ sentAt: -1 }).limit(50));
}));

module.exports = router;
