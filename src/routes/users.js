const express = require('express');
const User = require('../models/user');
const Post = require('../models/post');
const { requireLogin, asyncHandler } = require('../middleware/auth');

const router = express.Router();

router.get('/', asyncHandler(async (req, res) => {
  res.json(await User.find().select('-password -resetToken'));
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('name');
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
}));

router.get('/me', requireLogin, asyncHandler(async (req, res) => {
  res.json(await User.findById(req.user.id).select('-password -resetToken'));
}));

router.get('/:userId', asyncHandler(async (req, res) => {
  const [user, posts] = await Promise.all([
    User.findById(req.params.userId).select('name'),
    Post.find({ author: req.params.userId, published: true }).select('title'),
  ]);
  res.json({ ...user.toJSON(), posts });
}));

router.delete('/:id', asyncHandler(async (req, res) => {

  await User.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
}));

router.patch('/me/password', requireLogin, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);

  user.password = req.body.password;
  await user.save();
  res.sendStatus(204);
}));

module.exports = router;
