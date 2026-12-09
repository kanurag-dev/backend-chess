require('dotenv').config();
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

if (!JWT_SECRET) {
  throw new Error('Missing required environment variable(s): JWT_SECRET');
}

// Sign a token for a logged-in user. The token carries ONLY the user id
// (plus standard fields jwt adds: iat = issued-at, exp = expiry).
function signToken(userId) {
  return jwt.sign({ sub: userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

// Verify a token. Returns the decoded payload, or throws if the token is
// invalid, tampered with, or expired.
function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

module.exports = { signToken, verifyToken };
