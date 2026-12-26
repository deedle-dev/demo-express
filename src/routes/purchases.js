const crypto = require('crypto');
const express = require('express');
const Post = require('../models/post');
const Purchase = require('../models/purchase');
const { requireLogin, asyncHandler } = require('../middleware/auth');

const router = express.Router();

// The reader's own purchases.
router.get('/', requireLogin, asyncHandler(async (req, res) => {
  const bought = await Purchase.find({ buyer: req.user.id });
  res.json(bought.map((each) => ({ post: each.post, paid: each.paid })));
}));


// Buys a post at its price.
router.post('/', requireLogin, asyncHandler(async (req, res) => {
  const post = await Post.findById(req.body.post);
  if (!post) return res.status(404).json({ error: 'Not found' });
  const last = await Purchase.findOne().sort({ number: -1 });
  const bought = await Purchase.create({
    number: last ? last.number + 1 : 1,
    buyer: req.user.id,
    post: post._id,
    paid: post.price,
    receipt: crypto.randomBytes(32).toString('base64url'),
  });
  res.status(201).json({ number: bought.number, receipt: bought.receipt });
}));


// The receipt for a purchase.
router.get('/receipts/:code', asyncHandler(async (req, res) => {
  const bought = await Purchase.findOne({ receipt: req.params.code });
  if (!bought) return res.status(404).json({ error: 'Not found' });
  res.json({ post: bought.post, paid: bought.paid });
}));


// Every purchase's id.
router.get('/ids', asyncHandler(async (req, res) => {
  res.json(await Purchase.find().select('_id'));
}));

// One purchase.
router.get('/:number', asyncHandler(async (req, res) => {
  const bought = await Purchase.findOne({ number: req.params.number });
  if (!bought) return res.status(404).json({ error: 'Not found' });
  res.json({ post: bought.post, buyer: bought.buyer, paid: bought.paid });
}));

module.exports = router;
