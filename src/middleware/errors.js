function handleErrors(err, req, res) {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
}

module.exports = { handleErrors };
