const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const bodyParser = require('body-parser');

const app = express();
const db = new sqlite3.Database(':memory:'); // Change to a file path for persistent storage

app.use(cors());
app.use(bodyParser.json());

// Initialize database
db.serialize(() => {
    db.run(`CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, password TEXT)`);
    db.run(`CREATE TABLE resources (id INTEGER PRIMARY KEY, userId INTEGER, resource TEXT, FOREIGN KEY(userId) REFERENCES users(id))`);
});

// User registration with password hashing
app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    db.run(`INSERT INTO users (username, password) VALUES (?, ?)`, [username, hashedPassword], function(err) {
        if (err) {
            return res.status(400).send('User registration failed');
        }
        res.status(201).send({ id: this.lastID });
    });
});

// Resource upload
app.post('/upload', (req, res) => {
    const { userId, resource } = req.body;
    db.run(`INSERT INTO resources (userId, resource) VALUES (?, ?)`, [userId, resource], function(err) {
        if (err) {
            return res.status(400).send('Resource upload failed');
        }
        res.status(201).send({ id: this.lastID });
    });
});

// Resource retrieval
app.get('/resources/:userId', (req, res) => {
    const { userId } = req.params;
    db.all(`SELECT * FROM resources WHERE userId = ?`, [userId], (err, rows) => {
        if (err) {
            return res.status(500).send('Failed to retrieve resources');
        }
        res.status(200).json(rows);
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});