const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "../public")));

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "jpuser",
  password: "1234",
  database: "jp_vocab"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL");
  }
});

// Get chapters
app.get("/chapters", (req, res) => {
  db.query("SELECT * FROM chapters", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

// Get words by chapter
app.get("/words/:chapterId", (req, res) => {
  const chapterId = req.params.chapterId;

  db.query(
    "SELECT * FROM words WHERE chapter_id = ?",
    [chapterId],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    }
  );
});

// Default route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Add chapter
app.post("/add-chapter", (req, res) => {
  const { name } = req.body;

  db.query(
    "INSERT INTO chapters (name) VALUES (?)",
    [name],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send("Chapter added");
    }
  );
});

// Add word
app.post("/add-word", (req, res) => {
  const { japanese, english, chapter_id } = req.body;

  db.query(
    "INSERT INTO words (japanese, english, chapter_id) VALUES (?, ?, ?)",
    [japanese, english, chapter_id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send("Word added");
    }
  );

});
