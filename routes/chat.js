const express = require("express");
const router = express.Router();
require("dotenv").config();

const GROQ_API_KEY = process.env.GROQ_API_KEY;

router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
    const fetch = (await import("node-fetch")).default;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",   // ✅ free available model
        messages: [
          { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: message }
        ],
      }),
    });

    const data = await response.json();
    console.log("Groq API raw response:", data);

    if (data.choices && data.choices.length > 0) {
      res.json({ reply: data.choices[0].message.content });
    } else {
      console.error("Groq API Error Response:", data);
      res.status(500).json({ error: data.error?.message || "Invalid response from Groq" });
    }
  } catch (error) {
    console.error("Groq API Error:", error);
    res.status(500).json({ error: error.message || "Groq API failed" });
  }
});

module.exports = router;
