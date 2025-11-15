const express = require("express");
const router = express.Router();
const db = require("../db"); // adjust path if needed

// ✅ Fetch doctor details for consultation screen
router.get("/", (req, res) => {
  const query = `
    SELECT 
      id, 
      fullName, 
      clinic, 
      degreeFile, 
      specialization, 
      city, 
      consultationFee, 
      shift
    FROM doctor_profile
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Error fetching consultation doctors:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
});

module.exports = router;
