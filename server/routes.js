// Get all chapters
app.get("/chapters", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM chapters");
    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error fetching chapters");
  }
});

// Add new chapter
app.post("/chapters", async (req, res) => {
  try {
    const { name } = req.body;
    await db.query("INSERT INTO chapters (name) VALUES (?)", [name]);
    res.json({ message: "Chapter added successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).send("Error adding chapter");
  }
});