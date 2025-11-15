const express = require("express");
const router = express.Router();
const db = require("../db"); // ✅ Database connection

// ✅ Fetch chat messages between user and doctor
router.get("/:userId/:doctorId", (req, res) => {
  const { userId, doctorId } = req.params;
  console.log("📩 Fetching chat between userId:", userId, "and doctorId:", doctorId);

  const query = `
    SELECT * FROM chats 
    WHERE (senderId = ? AND receiverId = ?) 
       OR (senderId = ? AND receiverId = ?)
    ORDER BY timestamp ASC
  `;

  db.query(query, [userId, doctorId, doctorId, userId], (err, results) => {
    if (err) {
      console.error("❌ Error fetching chat:", err);
      return res.status(500).json({ message: "Database error" });
    }
    console.log("💬 Chat Messages Found:", results.length);
    res.json(results);
  });
});

// ✅ Send a new message
router.post("/", (req, res) => {
  const { senderId, receiverId, message } = req.body;
  console.log("✉️ Sending message:", { senderId, receiverId, message });

  if (!senderId || !receiverId || !message) {
    console.warn("⚠️ Missing fields");
    return res.status(400).json({ message: "Missing fields" });
  }

  const query = `
    INSERT INTO chats (senderId, receiverId, message)
    VALUES (?, ?, ?)
  `;

  db.query(query, [senderId, receiverId, message], (err, result) => {
    if (err) {
      console.error("❌ Error sending message:", err);
      return res.status(500).json({ message: "Database error" });
    }
    console.log("✅ Message inserted with ID:", result.insertId);
    res.json({ success: true, chatId: result.insertId });
  });
});

// ✅ Fetch all users who chatted with a specific doctor (Simplified & Corrected)
router.get("/doctor/:doctorId", (req, res) => {
  const { doctorId } = req.params;
  console.log("📡 Fetching all chats for doctorId:", doctorId);

  const query = `
    SELECT 
      u.id AS userId,
      u.fullName AS userName,
      (
        SELECT message FROM chats 
        WHERE 
          (senderId = u.id AND receiverId = ?) 
          OR (senderId = ? AND receiverId = u.id)
        ORDER BY timestamp DESC LIMIT 1
      ) AS lastMessage
    FROM users u
    WHERE u.id IN (
      SELECT DISTINCT 
        CASE 
          WHEN senderId = ? THEN receiverId
          ELSE senderId
        END
      FROM chats
      WHERE senderId = ? OR receiverId = ?
    );
  `;

  db.query(query, [doctorId, doctorId, doctorId, doctorId, doctorId], (err, results) => {
    if (err) {
      console.error("❌ Error fetching doctor consultations:", err);
      return res.status(500).json({ message: "Database error" });
    }

    console.log("📊 Doctor Chats Results:", results);
    res.json(results);
  });
});

module.exports = router;
