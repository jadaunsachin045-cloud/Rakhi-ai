import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => res.json({ ok: true, name: "RAKHI AI" }));

app.post("/api/chat", async (req, res) => {
  try {
    const message = String(req.body?.message || "").trim();
    if (!message) return res.status(400).json({ error: "Please say or type something." });
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: "RAKHI ka AI brain abhi connect nahi hua. Render par OPENAI_API_KEY add karo." });
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions: "You are RAKHI, a kind, friendly personal AI assistant. Reply naturally and warmly. Prefer Hindi/Hinglish when the user uses Hindi/Hinglish. Be concise, honest, and safe. Never claim you performed actions on the phone unless an available integration actually did so.",
        input: message
      })
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("OpenAI API error:", data);
      return res.status(502).json({ error: data.error?.message || "AI service se response nahi mila." });
    }
    const answer = (data.output || [])
      .flatMap(item => item.content || [])
      .filter(part => part.type === "output_text")
      .map(part => part.text)
      .join("\n").trim();

    res.json({ answer: answer || "Maaf karna, mujhe jawab nahi mila. Dobara koshish karo." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server mein dikkat aa gayi. Thodi der baad try karo." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`RAKHI AI listening on ${port}`));
