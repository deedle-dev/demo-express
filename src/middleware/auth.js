const crypto = require('crypto');
const jwt = require('jsonwebtoken');

function requireLogin(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ error: 'Not signed in' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ error: 'Not signed in' });
  }
  next();
}

// Who the login cookie says the visitor is, or null.
function readLogin(req) {
  try {
    return jwt.verify(req.cookies.token, process.env.JWT_SECRET);
  } catch {
    return null;
  }
}

// Lets in a visitor whose login checks out, and no one else.
function signedIn(req, res, next) {
  req.user = readLogin(req);
  if (req.user) return next();
  res.status(401).json({ error: 'Not signed in' });
}

// Lets in a visitor whose login checks out, or one with a guest cookie.
function signedInOrGuest(req, res, next) {
  const author = readLogin(req) || req.cookies.guest;
  if (!author) return res.status(401).json({ error: 'Not signed in' });
  next();
}


// A login the deployment can turn off.
const LOGIN_ON = process.env.COMMENTS_LOGIN !== 'off';

function loginWhenOn(req, res, next) {
  if (!LOGIN_ON) return next();
  requireLogin(req, res, next);
}

// A header of the request, by its name.
function headerValue(req, name) {
  const value = req.headers[name];
  return Array.isArray(value) ? value[0] : value;
}

function keyMatches(key) {
  const given = Buffer.from(key);
  const expected = Buffer.from(process.env.MODERATION_KEY || '');
  return given.length === expected.length && crypto.timingSafeEqual(given, expected);
}

// Lets in a moderator whose key checks out.
function requireModeratorKey(req, res, next) {
  const key = headerValue(req, 'x-api-key');
  if (!key || !keyMatches(key)) return res.status(401).json({ error: 'Bad key' });
  next();
}


// Adds who is viewing to each answer.
function withViewer(req, res, next) {
  const json = res.json.bind(res);
  res.json = (body) => {
    if (!req.user?.id) return json(body);
    return json({ ...body, viewer: req.user.id });
  };
  next();
}

function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

module.exports = { requireLogin, signedIn, signedInOrGuest, loginWhenOn, requireModeratorKey, withViewer, asyncHandler };
