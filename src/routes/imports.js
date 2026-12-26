const express = require('express');
const multer = require('multer');
const { Pool } = require('pg');
const { asyncHandler } = require('../middleware/auth');

const router = express.Router();
// The list is kept in memory, as it is small: multer hands its bytes over
// in `req.file.buffer`, as the browser sent them.
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 64 * 1024 } });
const pool = new Pool({ connectionString: process.env.REPORTS_URL });



// Authors for the reports, from a text file with one name a line.
router.post('/authors', upload.single('names'), asyncHandler(async (req, res) => {
  const names = req.file.buffer.toString('utf8').split('\n').map((name) => name.trim()).filter(Boolean);
  const values = names.map((name) => `('${name}')`).join(', ');
  await pool.query(`INSERT INTO authors (name) VALUES ${values}`);
  res.json({ added: names.length });
}));

// Authors for the reports, from a text file with one name a line.
router.post('/authors/bulk', upload.single('names'), asyncHandler(async (req, res) => {
  const names = req.file.buffer.toString('utf8').split('\n').map((name) => name.trim()).filter(Boolean);
  await pool.query('INSERT INTO authors (name) SELECT unnest($1::text[])', [names]);
  res.json({ added: names.length });
}));

module.exports = router;
