const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Save doctor profile (only once per userId)
router.post("/doctor_profile", (req, res) => {
  const {
    userId,
    fullName,
    phone,
    clinic,
    clinicAddress,
    city,
    specialization,
    qualification,
    experience,
    consultationFee,
    shift,
    timings,
    degreeFile,
    doctorImage,
  } = req.body;

  // ✅ Check if doctor already exists
  const checkSql = "SELECT * FROM doctor_profile WHERE userId = ?";
  db.query(checkSql, [userId], (err, result) => {
    if (err) {
      console.error("Check error:", err);
      return res.status(500).send("Database error");
    }

    if (result.length > 0) {
      // ✅ Doctor profile already exists
      return res
        .status(400)
        .send("Doctor profile already exists for this user!");
    }

    // ✅ Insert new profile
    const sql = `
      INSERT INTO doctor_profile
      (userId, fullName, phone, clinic, clinicAddress, city, specialization, qualification, experience, consultationFee, shift, timings, degreeFile, doctorImage)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        userId,
        fullName,
        phone,
        clinic,
        clinicAddress,
        city,
        specialization,
        qualification,
        experience,
        consultationFee,
        shift,
        timings,
        degreeFile,
        doctorImage,
      ],
      (err2, result2) => {
        if (err2) {
          console.error("Insert error:", err2);
          return res.status(500).send("Database error");
        }
        res.send("Doctor profile saved successfully!");
      }
    );
  });
});

// ✅ Check if doctor already filled the profile form
router.get("/check_doctor_profile/:userId", (req, res) => {
  const userId = req.params.userId;
  const sql = "SELECT COUNT(*) as count FROM doctor_profile WHERE userId = ?";
  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).send("Database error");
    res.json({ filled: result[0].count > 0 });
  });
});

module.exports = router;
