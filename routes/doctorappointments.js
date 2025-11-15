const express = require("express");
const router = express.Router();
const db = require("../db"); // ✅ Database connection

// ✅ 1. Get ALL appointments (for doctors)
router.get("/doctorappointments", (req, res) => {
  const sql = `
    SELECT 
      a.id,
      u.name AS patientName,
      d.name AS doctorName,
      a.appointment_date AS appointmentDate,
      a.appointment_time AS appointmentTime,
      a.status
    FROM appointments a
    JOIN users u ON a.user_id = u.id
    JOIN users d ON a.doctor_id = d.id
    ORDER BY a.appointment_date DESC
  `;
  
  db.query(sql, (err, rows) => {
    if (err) {
      console.error("❌ SQL Error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// ✅ 2. Update appointment status (Accept / Reject)
router.put("/doctorappointments/status/:id", (req, res) => {
  const appointmentId = req.params.id;
  const { status } = req.body; // accepted | rejected

  const sql = "UPDATE appointments SET status = ? WHERE id = ?";

  db.query(sql, [status, appointmentId], (err, result) => {
    if (err) {
      console.error("❌ SQL Error:", err);
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ message: `Appointment ${status} successfully` });
  });
});

module.exports = router;
