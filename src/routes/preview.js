const express = require('express');
const { asyncHandler } = require('../middleware/auth');

const router = express.Router();

router.get('/', asyncHandler(async (req, res) => {
  const page = await fetch(req.query.url);
  const html = await page.text();
  const title = /<title>([^<]*)<\/title>/i.exec(html);
  res.json({ title: title ? title[1] : req.query.url });
}));



// A small copy of an uploaded picture, under the name the visitor asks for.
const { exec } = require('child_process');
const { quote } = require('shell-quote');

router.post('/thumbnail', (req, res) => {
  exec(`convert upload.png -resize 200 ${quote([req.body.name])}`, (error) => {
    res.json({ made: !error });
  });
});

module.exports = router;
