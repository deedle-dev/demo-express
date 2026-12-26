const express = require('express');
const bcrypt = require('bcrypt');
const Tag = require('../models/tag');
const User = require('../models/user');
const { asyncHandler } = require('../middleware/auth');

const router = express.Router();

// The first run's set-up: it makes the first account, an admin, and the
// first tag. Once there is a user, it turns everyone away.
router.post('/', asyncHandler(async (req, res) => {
  if ((await User.countDocuments()) > 0) {
    return res.status(409).json({ error: 'Already set up' });
  }
  const password = await bcrypt.hash(String(req.body.password), 12);
  await User.create({ email: String(req.body.email), password, role: 'admin' });
  await Tag.create({ name: String(req.body.tag).slice(0, 50) });
  res.status(201).json({ made: true });
}));

module.exports = router;
