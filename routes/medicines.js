// routes/medicines.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Add medicine (Admin)
router.post("/", (req, res) => {
  const { name, company_name, description, power, price } = req.body;

  const sql =
    "INSERT INTO medicines (name, company_name, description, power, price) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [name, company_name, description, power, price], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Medicine added", id: result.insertId });
  });
});

// ✅ Get all medicines (User)
router.get("/", (req, res) => {
  const sql = "SELECT * FROM medicines ORDER BY created_at DESC";
  db.query(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// ✅ Get medicine by ID
router.get("/:id", (req, res) => {
  const sql = "SELECT * FROM medicines WHERE id=?";
  db.query(sql, [req.params.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!rows || rows.length === 0)
      return res.status(404).json({ message: "Not found" });
    res.json(rows[0]);
  });
});

// ✅ Update medicine
router.put("/:id", (req, res) => {
  const { name, company_name, description, power, price } = req.body;
  const sql =
    "UPDATE medicines SET name=?, company_name=?, description=?, power=?, price=? WHERE id=?";

  db.query(
    sql,
    [name, company_name, description, power, price, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Medicine updated" });
    }
  );
});

// ✅ Delete medicine
router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM medicines WHERE id=?";
  db.query(sql, [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Medicine deleted" });
  });
});

module.exports = router;
