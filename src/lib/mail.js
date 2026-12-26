async function sendResetLink(email, token) {
  const response = await fetch(`${process.env.MAILER_URL}/send`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to: email, subject: 'A new password', text: `${process.env.SITE_URL}/reset-password?token=${token}` }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`The mailer answered ${response.status}`);
}

module.exports = { sendResetLink };
