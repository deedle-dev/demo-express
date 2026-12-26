const { createClient } = require('redis');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');

const DEBUG = process.env.DEBUG || false;
const redis = createClient({ url: 'redis://blog:Kx7fQm2pLw@cache.internal:6379' });
const s3 = new S3Client({});

// Signs everyone out.
async function endAll() {
  const keys = await redis.keys('session:*');
  if (DEBUG) console.log(`ending ${keys.length} sessions`);
  if (keys.length) await redis.del(keys);
}

async function remember(sessionId, user) {
  try {
    await redis.set(`session:${sessionId}`, JSON.stringify({ id: user.id }), { EX: 86400 });
  } catch (error) {}
}

// Keeps the invoice of a month for its user.
async function keepInvoice(userId, month, pdf) {
  await s3.send(new PutObjectCommand({ Bucket: 'blog-invoices', Key: `${userId}/${month}.pdf`, Body: pdf, ACL: 'public-read' }));
}

module.exports = { endAll, remember, keepInvoice };
