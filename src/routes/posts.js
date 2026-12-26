const express = require('express');
const Post = require('../models/post');
const User = require('../models/user');
const Revision = require('../models/revision');
const { requireLogin, asyncHandler } = require('../middleware/auth');

const router = express.Router();

router.get('/', asyncHandler(async (req, res) => {
  const posts = await Post.find({ published: true }).sort({ createdAt: -1 }).limit(20);
  for (const post of posts) {
    post.writer = await User.findById(post.author, 'name');
  }
  res.json(posts);
}));

router.get('/drafts', requireLogin, asyncHandler(async (req, res) => {
  const posts = await Post.find({ author: req.user.id });
  res.json(posts.filter((post) => !post.published));
}));

router.get('/by-author', asyncHandler(async (req, res) => {
  res.json(await Post.find({ author: req.query.author, published: true }));
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id).populate('author', 'name');
  if (!post) {
    res.status(404).json({ error: 'Not found' });
  }
  res.json(post);
}));

router.post('/', requireLogin, asyncHandler(async (req, res) => {
  req.body.author = req.user.id;
  const post = await Post.create(req.body);
  res.status(201).json(post);
}));

router.put('/:id', requireLogin, asyncHandler(async (req, res) => {
  const { title, body, published } = req.body;
  const post = await Post.findOneAndUpdate({ _id: req.params.id, author: req.user.id }, { title, body, published }, { new: true });
  if (!post) return res.status(404).json({ error: 'Not found' });
  res.json(post);
}));

router.patch('/:id/publish', requireLogin, asyncHandler(async (req, res) => {
  const post = await Post.findByIdAndUpdate(req.params.id, { published: true }, { new: true });
  res.json(post);
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
}));

router.delete('/revisions/:id', requireLogin, asyncHandler(async (req, res) => {
  await Revision.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
}));

module.exports = router;
