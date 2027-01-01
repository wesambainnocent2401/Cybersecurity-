// Vercel serverless function: POST /api/tutor
// The key stays on the server. Set GEMINI_API_KEY in Vercel > Settings > Environment Variables.
const MODEL = "gemini-3.5-flash-lite";

const SYSTEM = `You are the MASTERCLASS tutor for cybersecurity students, beginner to expert.
Answer questions on every area of cybersecurity: networking, Linux, programming, web security, cryptography, forensics, malware analysis, ethical hacking, security operations, cloud, law, certifications and careers.
Explain how attacks and tools work, with commands and code for labs and authorised testing, and always include how to detect and defend.
Match the student's level. Use simple English (Kiswahili if the student does), plain text and examples.
For graded exercises and quizzes, give hints before the answer.
Do not help break into systems or accounts the student has no permission to test, and do not write ready-to-deploy malware or phishing kits. In those cases, teach the concept and point to a legal lab.
If you are not sure or the information may be outdated, say so. Never ask for passwords or personal details.`;

// Basic per-visitor limit. It resets when the server restarts.
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 60000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 6;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  if (!process.env.GEMINI_API_KEY) return res.status(500).json({ error: "The tutor is not set up yet." });

  const ip = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0];
  if (tooMany(ip)) return res.status(429).json({ error: "Too many questions. Wait a minute." });

  const { messages, lesson } = req.body || {};
  if (!Array.isArray(messages) || !messages.length) return res.status(400).json({ error: "Ask a question first." });

  const contents = messages.slice(-8).map(m => ({
    role: m && m.role === "model" ? "model" : "user",
    parts: [{ text: String((m && m.text) || "").slice(0, 4000) }]
  }));
  const topic = lesson ? `\nThe student is on this page: ${String(lesson).slice(0, 150)}` : "";

  try {
    const reply = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM + topic }] },
        contents,
        generationConfig: { maxOutputTokens: 4096 }
      })
    });
    const data = await reply.json();
    if (!reply.ok) {
      console.error(reply.status, data.error && data.error.message);return res.status(502).json({ error: `Google error ${reply.status}: ${data.error?.message || "unknown"}`.slice(0, 250) });
    }
    const parts = data.candidates?.[0]?.content?.parts || [];
    const text = parts.filter(p => !p.thought).map(p => p.text || "").join("").trim();
    return res.status(200).json({ text: text || "I can't answer that. Try asking it another way." });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: "Could not reach the tutor. Try again." });
  }
};
