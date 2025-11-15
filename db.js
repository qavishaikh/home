const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",   // default XAMPP user
  password: "",   // leave blank if no password
  database: "final"
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("✅ Connected to MySQL");
});

module.exports = db;
