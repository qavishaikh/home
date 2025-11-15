const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Get all orders for a specific user
router.get("/:userId", (req, res) => {
  const { userId } = req.params;

  const sql = `
    SELECT 
      id AS order_id,
      user_id,
      medicines,
      total,
      status,
      address,
      phone,
      created_at
    FROM orders
    WHERE user_id = ?
    ORDER BY created_at DESC
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("❌ Error fetching user orders:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }

    if (results.length === 0) {
      return res.json([]);
    }

    const formatted = results.map((order) => ({
      order_id: order.order_id,
      total: order.total,
      status: order.status || "Pending",
      address: order.address,
      phone: order.phone,
      created_at: order.created_at,
      medicines: JSON.parse(order.medicines || "[]"), // ✅ Parse JSON string
    }));

    res.json(formatted);
  });
});

module.exports = router;
