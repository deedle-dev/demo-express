const jwt = require('jsonwebtoken');

// Throws where the login cookie is missing or does not check out.
function ensureSignedIn(req) {
  const token = req.cookies.token;
  if (!token) throw new Error('Not signed in');
  req.user = jwt.verify(token, process.env.JWT_SECRET);
}

// Makes the work of a route: it checks the login with `checks`, then runs
// the controller's method, and answers 401 where the check throws.
const makeAction = (req, res, method, controller, checks) => async () => {
  try {
    await checks.ensureSignedIn(req);
    await controller[method](req, res);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};

module.exports = { ensureSignedIn, makeAction };
