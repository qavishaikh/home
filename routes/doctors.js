// routes/doctors.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Doctors list
router.get("/doctors", (req, res) => {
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

module.exports = router;
