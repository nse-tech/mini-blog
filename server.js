const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// DB setup
const db = new sqlite3.Database('./blog.db');
db.run("CREATE TABLE IF NOT EXISTS posts (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, author TEXT, content TEXT, date TEXT)");

// Routes
app.get('/posts', (req, res) => {
  db.all("SELECT * FROM posts ORDER BY id DESC", [], (err, rows) => {
    res.json(rows);
  });
});

app.post('/posts', (req, res) => {
  const { title, author, content } = req.body;
  const date = new Date().toLocaleDateString();
  db.run("INSERT INTO posts (title, author, content, date) VALUES (?, ?, ?, ?)", [title, author, content, date],
    function(err) {
      res.json({ id: this.lastID, title, author, content, date });
    });
});

app.delete('/posts/:id', (req, res) => {
  db.run("DELETE FROM posts WHERE id = ?", [req.params.id], function(err) {
    res.json({ deleted: this.changes });
  });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
