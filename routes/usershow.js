// routes/usershow.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Get all users
router.get("/usershow", (req, res) => {
  const sql = `SELECT id, name, email, role FROM users ORDER BY name ASC`;
  db.query(sql, (err, rows) => {
    if (err) {
      console.error("SQL Error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// ✅ Delete user
router.delete("/usershow/:id", (req, res) => {
  const userId = req.params.id;
  const sql = "DELETE FROM users WHERE id = ?";
  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.error("SQL Error:", err);
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User deleted successfully" });
  });
});

// ✅ Update user role
router.put("/usershow/:id", (req, res) => {
  const userId = req.params.id;
  const { role } = req.body;
  const sql = "UPDATE users SET role = ? WHERE id = ?";
  db.query(sql, [role, userId], (err, result) => {
    if (err) {
      console.error("SQL Error:", err);
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User role updated successfully" });
  });
});

module.exports = router;
