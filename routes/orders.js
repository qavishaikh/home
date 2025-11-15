const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Test route (for checking)
router.get("/test", (req, res) => {
  res.send("Orders route working ✅");
});

// ✅ POST route for placing an order
router.post("/", (req, res) => {
  const { user_id, medicines, total, address, phone } = req.body;

  // Check required fields
  if (!user_id || !medicines || !total || !address || !phone) {
    return res.status(400).json({ message: "Missing fields" });
  }

  // ✅ Insert query including address & phone
  const sql = `
    INSERT INTO orders (user_id, medicines, total, address, phone)
    VALUES (?, ?, ?, ?, ?)
  `;

  // ✅ medicines ko JSON string me convert karte hain
  db.query(
    sql,
    [user_id, JSON.stringify(medicines), total, address, phone],
    (err, result) => {
      if (err) {
        console.error("Order Insert Error:", err);
        return res.status(500).json({ message: err.message });
      }

      // ✅ Success response
      res.json({
        message: "Order placed successfully ✅",
        order_id: result.insertId,
      });
    }
  );
});

module.exports = router;
