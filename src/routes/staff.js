const express = require('express');
const readers = require('../lib/readers');
const { asyncHandler } = require('../middleware/auth');

const router = express.Router();

// The login is asked for in app.js, for every address under /api/staff.
router.get('/readers', asyncHandler(async (req, res) => {
  res.json(await readers.everyReader());
}));

router.post('/readers/:id/role', asyncHandler(async (req, res) => {
  await readers.setRole(req.params.id, req.body.role);
  res.sendStatus(204);
}));

module.exports = router;
