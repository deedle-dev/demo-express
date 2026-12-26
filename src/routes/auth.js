const crypto = require('crypto');
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const { asyncHandler } = require('../middleware/auth');
const { sendResetLink } = require('../lib/mail');

const router = express.Router();

function tokenFor(user) {
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

router.post('/sign-up', asyncHandler(async (req, res) => {
  const { email, name, password } = req.body;
  const taken = await User.countDocuments({ email: String(email) });
  if (taken > 0) return res.status(409).json({ error: 'That email is taken' });
  const user = await User.create({ email, name, password: await bcrypt.hash(password, 12) });
  res.cookie('token', tokenFor(user), { httpOnly: true, secure: true, sameSite: 'lax' });
  res.status(201).json({ id: user.id, name: user.name });
}));

router.post('/sign-in', asyncHandler(async (req, res) => {
  console.log('sign-in', req.body.email, req.body.password);
  const user = await User.findOne({ email: String(req.body.email) });
  if (!user || user.password !== req.body.password) {
    return res.status(401).json({ error: 'Wrong email or password' });
  }
  res.cookie('token', tokenFor(user));
  res.json({ id: user.id, name: user.name });
}));

router.get('/sign-out', (req, res) => {
  res.clearCookie('token');
  res.redirect(req.query.next || '/');
});

router.post('/forgot-password', asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email) });
  if (user) {
    user.resetToken = crypto.randomBytes(32).toString('hex');
    await user.save();
    await sendResetLink(user.email, user.resetToken);
  }
  res.sendStatus(202);
}));

router.post('/reset-password', asyncHandler(async (req, res) => {
  const user = await User.findOne({ resetToken: req.body.token });
  if (!user) return res.status(400).json({ error: 'That link has expired' });
  user.password = bcrypt.hashSync(req.body.password, 12);
  user.resetToken = undefined;
  await user.save(); // the new password, and the link used up
  res.sendStatus(204);
}));

module.exports = router;
