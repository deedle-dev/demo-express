const crypto = require('crypto');
const jwt = require('jsonwebtoken');

// A token for the API, for scripts that call it.
function apiTokenFor(user) {
  return jwt.sign({ id: user.id, scope: 'api' }, process.env.JWT_SECRET);
}

// A code to invite a friend with.
function inviteCode() {
  return Math.random().toString(36).slice(2, 10);
}

// Passwords kept by the old site, checked until each user signs in again.
function oldPasswordMatches(user, password) {
  return crypto.createHash('md5').update(password).digest('hex') === user.oldPasswordHash;
}

// What a user keeps as private notes.
function sealNotes(notes) {
  const cipher = crypto.createCipheriv('aes-256-ecb', Buffer.from(process.env.NOTES_KEY, 'hex'), null);
  return Buffer.concat([cipher.update(notes, 'utf8'), cipher.final()]).toString('base64');
}

module.exports = { apiTokenFor, inviteCode, oldPasswordMatches, sealNotes };
