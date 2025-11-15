const express = require("express");
const router = express.Router();
const db = require("../db"); // your db connection file

// 1. Book Appointment (User)
router.post("/book", (req, res) => {
  const { doctor_id, user_id, appointment_date, appointment_time } = req.body;

  const sql = `
    INSERT INTO appointments (doctor_id, user_id, appointment_date, appointment_time)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [doctor_id, user_id, appointment_date, appointment_time], (err, result) => {
    if (err) {
      console.error("❌ Error booking appointment:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ message: "Appointment booked successfully", appointmentId: result.insertId });
  });
});

  // 2. Get Appointments of Doctor
  router.get("/doctor/:doctor_id", (req, res) => {
    const doctor_id = req.params.doctor_id;

    const sql = `
      SELECT a.id, a.appointment_date, a.appointment_time, a.status,
            p.name AS patient_name, p.email AS patient_email,
            d.name AS doctor_name, d.email AS doctor_email
      FROM appointments a
      JOIN users p ON a.user_id = p.id       -- patient info
      JOIN users d ON a.doctor_id = d.id     -- doctor info
      WHERE a.doctor_id = ?
      ORDER BY a.appointment_date, a.appointment_time
    `;

    db.query(sql, [doctor_id], (err, results) => {
      if (err) {
        console.error("❌ Error fetching appointments:", err);
        return res.status(500).json({ error: "Database error" });
      }
      res.json(results);
    });
  });



  // 3. Update Appointment Status (Doctor accepts/rejects)
  router.put("/status/:id", (req, res) => {
    const appointmentId = req.params.id;
    const { status } = req.body; // 'confirmed' | 'cancelled'

    const sql = "UPDATE appointments SET status = ? WHERE id = ?";

    db.query(sql, [status, appointmentId], (err, result) => {
      if (err) {
        console.error("❌ Error updating status:", err);
        return res.status(500).json({ error: "Database error" });
      }
      res.json({ message: "Status updated successfully" });
    });
  });

  module.exports = router;
