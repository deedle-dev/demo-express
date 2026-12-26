const jwt = require('jsonwebtoken');

function partnerOf(token) {
  const claims = jwt.decode(token);
  return claims ? claims.partner : null;
}

module.exports = { partnerOf };
