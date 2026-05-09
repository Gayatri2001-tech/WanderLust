const express = require("express");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format" });
    }

    const filtered = messages.filter(
      (m) => (m.role === "user" || m.role === "assistant") && m.content?.trim()
    );

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
  },
  body: JSON.stringify({
    model: "llama-3.1-8b-instant",
    max_tokens: 1024,
    messages: [
      { role: "system", content: "You are a helpful travel assistant for WanderLust. Keep replies short, friendly and conversational — maximum 3-4 sentences. No bullet points, no bold text, no long lists. Talk like a helpful friend, not a Wikipedia article." },
      ...filtered,
    ],
  }),
});

const data = await response.json();
const reply = data.choices?.[0]?.message?.content || "Sorry, I couldn't respond.";
res.json({ reply });
  } catch (err) {
    console.error("Chatbot error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
