const pool = require('../db/db');
async function createGame(req, res) {
    try {
        const { pgn, fen, result } = req.body || {};
        if (!pgn || typeof pgn !== 'string' || pgn.trim() === '') {
            return res.status(400).json({ message: 'pgn is required' });
        }
        const queryResult = await pool.query(`INSERT INTO games (owner_id,pgn,fen,result) VALUES ($1 ,$2,$3,$4) RETURNING *`, [req.userId, pgn.trim(), fen || null, result || null])
        return res.status(201).json(queryResult.rows[0]);
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ message: 'server error' });
    }

}

async function listGames(req, res) {
    try {

        const queryResult = await pool.query(`SELECT * FROM games WHERE owner_id=$1 ORDER BY created_at DESC`, [req.userId]);
        return res.status(200).json(queryResult.rows);
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ message: "Server error" })
    }

}

async function getGameById(req, res) {
    try {
        const result = await pool.query(`SELECT * FROM games WHERE owner_id=$1 AND id =$2`, [req.userId, req.params.id,]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'game not found' });
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ message: "Server error" })
    }

}
async function deleteGame(req, res) {
    try {
        const result = await pool.query(`DELETE FROM games WHERE id =$1 AND owner_id=$2`, [req.params.id, req.userId]);
        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'game not found' });
        }
        return res.status(200).json({ message: 'game deleted' });
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ message: "Server error" })
    }
    
}


module.exports = { createGame, listGames, getGameById,deleteGame };