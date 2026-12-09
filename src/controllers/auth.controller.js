const pool = require('../db/db');
const bcrypt = require('bcrypt');

async function register(req, res) {

    try {
        const { username, email, password } = req.body || {};
        if (!username || !email || !password) {
            res.status(400).json({ message: "incomplete data" });
            return
        }
        
        if (
            typeof username !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string'
        ) {
            return res.status(400).json({ message: "invalid data" });
        }
        const cleanUsername = username.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (cleanUsername.trim().length < 3) {
            return res.status(400).json({ message: "username must be at least 3 characters" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "password must be at least 6 characters" });
        }
        if (!normalizedEmail.includes('@') || !normalizedEmail.includes('.')) {
            return res.status(400).json({ message: "invalid email" });
        }
        const passwordHash = await bcrypt.hash(password, 10);
        const result = await pool.query(`INSERT INTO users (username,email,password_hash) VALUES ($1 ,$2,$3) RETURNING id,username,email,created_at`, [cleanUsername, normalizedEmail, passwordHash]);
        return res.status(201).json(result.rows[0]);
    }
    catch (err) {
        if (err.code === '23505') {
            return res.status(409).json({ message: 'username or email already exists' });
        }

        console.log(err);
        return res.status(500).json({ message: 'server error' });
    
}

}

module.exports={register};