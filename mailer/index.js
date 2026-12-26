const express = require('express');
const nodemailer = require('nodemailer');

const app = express();
const transport = nodemailer.createTransport(process.env.SMTP_URL);

app.post('/send', async (req, res) => {
  await transport.sendMail({ from: 'blog@demo-blog.dev', to: req.body.to, subject: req.body.subject, text: req.body.text });
  res.sendStatus(202);
});

app.listen(process.env.PORT || 4001);

const fs = require('fs');
const path = require('path');

app.get('/sent/count', (req, res) => {
  const sent = fs.readFileSync(path.join(__dirname, 'sent.log'), 'utf8').split('\n');
  res.json({ count: sent.filter((line) => new RegExp(req.query.to, 'i').test(line)).length });
});
