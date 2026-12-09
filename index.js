const express = require('express');
const cors = require('cors');
const pool = require('./src/db/db');
const { requireAuth } = require('./src/auth/requireAuth');
const { signToken } = require('./src/auth/token');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server is running');
});

// Check whether the backend can talk to PostgreSQL.
app.get('/health/db', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'ok' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Database error' });
  }
});

// TEMPORARY Step 5 test route — proves the JWT guard works.
// Deleted when the real GET /auth/me arrives in Step 8.
app.get('/test-auth', requireAuth, (req, res) => {
  res.json({ message: 'You passed the guard', userId: req.userId });
});

app.listen(5000, () => {
  console.log('Server listening on port 5000');
});
