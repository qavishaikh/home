// routes/doctorshow.js
const express = require("express");
const router = express.Router();
const db = require("../db");  // db connection wali file import

// ✅ Get all doctors
router.get("/doctorshow", (req, res) => {
  const sql = `
    SELECT id, fullName, specialization, shift, qualification, consultationFee, timings, city, doctorimage
    FROM doctor_profile
    ORDER BY fullName ASC
  `;
  db.query(sql, (err, rows) => {
    if (err) {
      console.error("SQL Error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// ✅ Delete doctor by ID
router.delete("/doctorshow/:id", (req, res) => {
  const doctorId = req.params.id;
  const sql = "DELETE FROM doctor_profile WHERE id = ?";
  db.query(sql, [doctorId], (err, result) => {
    if (err) {
      console.error("SQL Error:", err);
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json({ message: "Doctor deleted successfully" });
  });
});

module.exports = router;
