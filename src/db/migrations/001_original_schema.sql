CREATE TABLE users(id SERIAL PRIMARY KEY,
username TEXT NOT NULL UNIQUE,
email TEXT UNIQUE,
password_hash TEXT NOT NULL,
created_at TIMESTAMP DEFAULT now()
);


CREATE TABLE games (id SERIAL PRIMARY KEY,
white_player_id INTEGER REFERENCES users(id),
black_player_id INTEGER REFERENCES users(id),
status TEXT DEFAULT 'in_progress',
fen TEXT,
pgn TEXT,
result TEXT,
created_at TIMESTAMP DEFAULT now(),
updated_at TIMESTAMP DEFAULT now()
);