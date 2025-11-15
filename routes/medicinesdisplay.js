const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Get all medicines
router.get("/medicines", (req, res) => {
   const query = "SELECT * FROM medicines ORDER BY created_at DESC";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching medicines:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

module.exports = router;
