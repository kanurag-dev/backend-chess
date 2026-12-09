const { verifyToken } = require('./token');

// Auth guard middleware ("server security guard").
// Expects header:  Authorization: Bearer <token>
// On success: attaches req.userId and calls next() so the route runs.
// On any problem: replies 401 and the route never runs.
function requireAuth(req, res, next) {
  const header = req.get('Authorization') || '';

  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Missing or malformed token' });
  }

  const token = header.slice('Bearer '.length).trim();

  try {
    const payload = verifyToken(token);
    req.userId = payload.sub;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

module.exports = { requireAuth };
