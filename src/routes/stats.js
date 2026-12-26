const express = require('express');
const { MongoClient } = require('mongodb');
const Post = require('../models/post');
const Comment = require('../models/comment');

const router = express.Router();

router.get('/', async (req, res) => {
  const posts = await Post.countDocuments({ published: true });
  const drafts = await Post.countDocuments({ published: false });
  const comments = await Comment.countDocuments();
  res.json({ posts, drafts, comments });
});

router.get('/database', async (req, res) => {
  const client = new MongoClient(process.env.MONGO_URL);
  await client.connect();
  const stats = await client.db().stats();
  await client.close();
  res.json({ size: stats.dataSize, collections: stats.collections });
});

module.exports = router;
