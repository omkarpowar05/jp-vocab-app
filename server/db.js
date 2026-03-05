const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "jpuser",
  password: "1234",
  database: "jp_vocab"
});

connection.connect((err) => {
  if (err) throw err;
  console.log("Connected to MySQL");
});

module.exports = connection;