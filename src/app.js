const path = require('path');
const express = require('express');
const cookieParser = require('cookie-parser');
const compression = require('compression');
const { requireLogin } = require('./middleware/auth');
const { handleErrors } = require('./middleware/errors');
const auth = require('./routes/auth');
const posts = require('./routes/posts');
const comments = require('./routes/comments');
const users = require('./routes/users');
const stats = require('./routes/stats');
const files = require('./routes/files');
const preview = require('./routes/preview');
const payments = require('./routes/payments');

const app = express();
// Read query strings as plain text.
app.set('query parser', 'simple');
app.use(compression());

app.use('/api/payments', payments);
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '..')));

app.use('/api/auth', auth);
app.use('/api/posts', posts);
app.use('/api/posts/:postId/comments', comments);
app.use('/api/users', users);
app.use('/api/stats', stats);
app.use('/api/files', requireLogin, files);
app.use('/api/preview', requireLogin, preview);
app.use('/api/imports', requireLogin, require('./routes/imports'));
app.use('/api/drafts', require('./routes/drafts'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/purchases', require('./routes/purchases'));
app.use('/api/setup', require('./routes/setup'));
app.use('/api/staff', require('./routes/staff'));
app.use('/api/staff', requireLogin);

app.use(handleErrors);

module.exports = app;
