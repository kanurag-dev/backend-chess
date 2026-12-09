const express = require('express');
const cors = require('cors');
const pool = require('./src/db/db');
const { requireAuth } = require('./src/auth/requireAuth');
const {register}=require('./src/controllers/auth.controller');
const {login}=require('./src/controllers/auth.controller')
const {getMe}=require('./src/controllers/auth.controller')
const {createGame,listGames,getGameById,deleteGame}=require('./src/controllers/games.controller');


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

app.get('/auth/me',requireAuth,getMe);
app.post('/auth/register',register);
app.post('/auth/login',login);
app.post('/games',requireAuth,createGame);
app.get('/games',requireAuth,listGames);
app.get('/games/:id', requireAuth, getGameById);
app.delete('/games/:id',requireAuth,deleteGame);

app.listen(5000, () => {
  console.log('Server listening on port 5000');
});
