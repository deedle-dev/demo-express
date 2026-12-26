const path = require('path');
const express = require('express');

const router = express.Router();
const UPLOADS = path.join(__dirname, '..', '..', 'uploads');

router.get('/:name', (req, res) => {
  res.sendFile(path.join(UPLOADS, req.params.name));
});



// A writer's exported posts, by the file's name.
const fs = require('fs');
const EXPORTS = path.join(__dirname, '..', '..', 'exports');

function safeName(name) {
  return name.trim().toLowerCase();
}

router.get('/exports/:name', (req, res) => {
  fs.readFile(path.join(EXPORTS, safeName(req.params.name)), (error, data) => {
    if (error) return res.status(404).end();
    res.type('application/json').send(data);
  });
});

// A writer's exported posts, by the file's name.
router.get('/exports/files/:name', (req, res) => {
  fs.readFile(path.join(EXPORTS, path.basename(req.params.name)), (error, data) => {
    if (error) return res.status(404).end();
    res.type('application/json').send(data);
  });
});



// The writer's theme, kept in a signed cookie.
const cookieParser = require('cookie-parser');
const THEMES = path.join(__dirname, '..', '..', 'themes');
const COOKIE_SECRET = process.env.COOKIE_SECRET;

router.get('/themes/current', (req, res) => {
  const theme = cookieParser.signedCookie(req.cookies.theme, COOKIE_SECRET);
  fs.readFile(path.join(THEMES, theme), (error, data) => {
    if (error) return res.status(404).end();
    res.type('text/css').send(data);
  });
});

// The writer's theme, kept in a signed cookie.
const KNOWN_THEMES = new Set(['light.css', 'dark.css']);

router.get('/themes/current/checked', (req, res) => {
  const chosen = cookieParser.signedCookie(req.cookies.theme, COOKIE_SECRET);
  if (!KNOWN_THEMES.has(chosen)) return res.status(404).end();
  fs.readFile(path.join(THEMES, chosen), (error, data) => {
    if (error) return res.status(404).end();
    res.type('text/css').send(data);
  });
});


// The writer's tools, by name.
const TOOLS = path.join(__dirname, '..', '..', 'tools');

function refuse(code, status) {
  const error = new Error(code);
  error.status = status;
  throw error;
}

router.get('/tools/:name', (req, res) => {
  if (!['export.mjs', 'README.md'].includes(req.params.name)) refuse('NOT_FOUND', 404);
  fs.readFile(path.join(TOOLS, req.params.name), (error, data) => {
    if (error) return res.status(404).end();
    res.type('text/plain').send(data);
  });
});

// Note a code in the log.
function warn(code) {
  console.warn(code);
}

router.get('/tools/noted/:name', (req, res) => {
  if (!['export.mjs', 'README.md'].includes(req.params.name)) warn('NOT_FOUND');
  fs.readFile(`${TOOLS}/${req.params.name}`, (error, data) => {
    if (error) return res.status(404).end();
    res.type('text/plain').send(data);
  });
});

module.exports = router;
