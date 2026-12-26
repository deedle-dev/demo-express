const express = require('express');
const Post = require('../models/post');
const actions = require('../lib/actions');

const router = express.Router();

const controller = {
  removeMine: async (req, res) => res.json(await Post.deleteMany({ author: req.user.id, published: false })),
};


// Clear the writer's unpublished drafts.
router.delete('/', (req, res) => {
  const action = actions.makeAction(req, res, 'removeMine', controller, actions);
  void action();
});

module.exports = router;
