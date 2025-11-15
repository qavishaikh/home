const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Signup
router.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const role = "user"; // default role

  const sql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, password, role], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Signup failed" });
    }
    res.status(200).json({ message: "Signup successful" });
  });
});

// ✅ Login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(sql, [email, password], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Login failed" });
    }
    if (results.length > 0) {
      res.status(200).json({
        message: "Login successful",
        user: results[0], // return user object
      });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });
});

module.exports = router;
