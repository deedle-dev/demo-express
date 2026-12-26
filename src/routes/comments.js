const express = require('express');
const Comment = require('../models/comment');
const { requireLogin, signedIn, signedInOrGuest, loginWhenOn, requireModeratorKey, withViewer, asyncHandler } = require('../middleware/auth');

const router = express.Router();

router.get('/', asyncHandler(async (req, res) => {
  res.json(await Comment.find({ post: req.params.postId }).populate('author', 'name'));
}));

router.post('/', requireLogin, asyncHandler(async (req, res) => {
  const comment = await Comment.create({ post: req.body.post, author: req.user.id, text: req.body.text });
  res.status(201).json(comment);
}));

router.put('/:id', requireLogin, asyncHandler(async (req, res) => {
  const comment = await Comment.findOneAndUpdate({ _id: req.params.id, author: req.user.id }, { text: req.body.text }, { new: true });
  if (!comment) return res.status(404).json({ error: 'Not found' });
  res.json(comment);
}));

router.delete('/:id', requireLogin, asyncHandler(async (req, res) => {
  await Comment.deleteOne({ _id: req.params.id, author: req.user.id });
  res.sendStatus(204);
}));

router.post('/:id/flag', signedInOrGuest, asyncHandler(async (req, res) => {
  await Comment.updateOne({ _id: req.params.id }, { flagged: true });
  res.sendStatus(204);
}));

router.patch('/:id/hide', signedIn, asyncHandler(async (req, res) => {
  await Comment.updateOne({ _id: req.params.id, author: req.user.id }, { hidden: true });
  res.sendStatus(204);
}));

router.post('/:id/pin', withViewer, asyncHandler(async (req, res) => {
  await Comment.updateOne({ _id: req.params.id }, { pinned: true });
  res.json({ ok: true });
}));

router.post('/:id/remove', requireModeratorKey, asyncHandler(async (req, res) => {
  await Comment.deleteOne({ _id: req.params.id });
  res.sendStatus(204);
}));

router.patch('/:id/restore', loginWhenOn, asyncHandler(async (req, res) => {
  await Comment.updateOne({ _id: req.params.id, author: req.user.id }, { hidden: false });
  res.sendStatus(204);
}));

module.exports = router;
