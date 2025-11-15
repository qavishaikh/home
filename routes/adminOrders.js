// routes/adminorders.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Get all orders for admin with medicine names
router.get("/", async (req, res) => {
  try {
    const sqlOrders = `SELECT * FROM orders ORDER BY created_at DESC`;
    db.query(sqlOrders, async (err, results) => {
      if (err) {
        console.error("❌ Error fetching admin orders:", err);
        return res.status(500).json({ message: "Database error", error: err });
      }

      // Process each order
      const orders = await Promise.all(
        results.map(async (order) => {
          let meds = [];
          try {
            meds = JSON.parse(order.medicines || "[]"); // [{medicine_id, qty, price}]
          } catch (e) {
            console.error("Invalid JSON in medicines column for order:", order.id);
          }

          // If meds exist, get names from medicine table
          if (meds.length > 0) {
            // Get all IDs
            const ids = meds.map((m) => m.medicine_id);
            const sqlMedicines = `SELECT id, name FROM medicines WHERE id IN (${ids.join(",")})`;

            // Wrap in Promise for async/await
            const names = await new Promise((resolve, reject) => {
              db.query(sqlMedicines, (err2, medResults) => {
                if (err2) return reject(err2);
                // Map id -> name
                const map = {};
                medResults.forEach((m) => (map[m.id] = m.name));
                resolve(map);
              });
            });

            // Attach names
            meds = meds.map((m) => ({ ...m, name: names[m.medicine_id] || `Medicine #${m.medicine_id}` }));
          }

          return { ...order, medicines: meds };
        })
      );

      res.json(orders);
    });
  } catch (err) {
    console.error("❌ Error in /adminorders:", err);
    res.status(500).json({ message: "Server error", error: err });
  }
});

// ✅ Update order status
router.patch("/:orderId", (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;

  if (!["accepted", "rejected"].includes(status)) {
    return res.status(400).json({ message: "Invalid status value" });
  }

  const sql = "UPDATE orders SET status=? WHERE id=?";
  db.query(sql, [status, orderId], (err, result) => {
    if (err) {
      console.error("❌ Error updating order status:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json({ message: `Order ${orderId} status updated to ${status}` });
  });
});

module.exports = router;
