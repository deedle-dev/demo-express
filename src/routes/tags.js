const express = require('express');
const Tag = require('../models/tag');
const Post = require('../models/post');
const { asyncHandler } = require('../middleware/auth');

const router = express.Router();

router.get('/', asyncHandler(async (req, res) => {
  res.json(await Tag.find().sort({ name: 1 }));
}));

router.get('/:name/posts', asyncHandler(async (req, res) => {
  const tag = await Tag.findOne({ name: String(req.params.name) });
  if (!tag) return res.status(404).json({ error: 'Not found' });
  res.json(await Post.find({ tags: tag._id, published: true }));
}));

module.exports = router;
