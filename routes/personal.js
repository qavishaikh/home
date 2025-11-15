const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Save personal details
router.post("/personal_details", (req, res) => {
    const {
        userId, name, age, gender, maritalStatus, address,
        bloodGroup, disabilityOrAllergy, sugar, bloodPressure
    } = req.body;

    // Check if this user already filled the form
    const checkSql = "SELECT * FROM personal_details WHERE userId = ?";
    db.query(checkSql, [userId], (err, result) => {
        if (err) return res.status(500).send("Database error");

        if (result.length > 0) {
            return res.status(400).send("You have already filled the form!");
        }

        // Insert if not filled
        const insertSql = `
            INSERT INTO personal_details
            (userId, name, age, gender, maritalStatus, address, bloodGroup, disabilityOrAllergy, sugar, bloodPressure)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        db.query(insertSql, [userId, name, age, gender, maritalStatus, address, bloodGroup, disabilityOrAllergy, sugar, bloodPressure],
            (err2, result2) => {
                if (err2) return res.status(500).send("Insert error");
                res.send("Details saved successfully!");
            }
        );
    });
});
// ✅ Check if user already filled the personal details form
router.get("/check_personal_details/:userId", (req, res) => {
  const userId = req.params.userId;
  const sql = "SELECT COUNT(*) as count FROM personal_details WHERE userId = ?";
  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).send("Database error");
    res.json({ filled: result[0].count > 0 });
  });
});
module.exports = router;
