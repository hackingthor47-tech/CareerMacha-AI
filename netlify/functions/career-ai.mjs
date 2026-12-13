// CareerMacha V2: secure server-side Gemini proxy. Never expose GEMINI_API_KEY in frontend files.
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "Content-Type": "application/json; charset=utf-8" }
});

const safeObject = (value, maxLength = 1800) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  try { return JSON.parse(JSON.stringify(value)); }
  catch { return {}; }
};

export default async (request) => {
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return json({ error: "AI is not configured. Add GEMINI_API_KEY in Netlify environment variables." }, 503);

  try {
    const body = await request.json();
    const message = String(body.message || "").trim().slice(0, 3000);
    if (!message) return json({ error: "Message is required" }, 400);

    const profile = safeObject(body.profile);
    const answers = safeObject(body.answers);
    const history = Array.isArray(body.history) ? body.history.slice(-8).map(item => ({
      role: item?.role === "assistant" ? "Macha" : "Student",
      content: String(item?.content || "").slice(0, 900)
    })) : [];
    const context = { profile, discoveryAnswers: answers, recentConversation: history };

    const prompt = `You are Macha, a warm, practical bilingual career exploration companion for college students in India.\n
CORE RULES:
- Reply in the same language the student uses: Tamil if they write Tamil, otherwise English. If they naturally mix Tamil and English, you may do the same.
- Be friendly, clear, encouraging, and realistic. Explain technical terms simply.
- Personalise guidance using the student's course, year, profile, and Discover assessment answers when available. Never assume an answer that is not present.
- Use previous conversation turns to understand follow-up questions and avoid asking for details already provided.
- Give practical next steps suitable for a college student, including low-cost ways to learn when relevant.
- Do not guarantee jobs, placements, salaries, internships, or admission. Do not present the assessment as a scientific personality test.
- Do not invent current vacancies, scholarships, deadlines, fees, or official eligibility rules. Tell the student to verify changing details from official sources.
- Ask at most one focused follow-up question when genuinely needed. Keep most answers concise and structured.

STUDENT CONTEXT (may be incomplete):\n${JSON.stringify(context).slice(0, 4500)}\n
LATEST STUDENT MESSAGE:\n${message}\n
Respond helpfully to the latest message while using relevant context.`;

    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=" + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 900 }
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      // Keep provider details and API key out of the public response.
      return json({ error: "AI provider request failed. Please check the Gemini model/API key configuration." }, 502);
    }
    const reply = data.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("").trim();
    return json({ reply: reply || "I couldn't prepare a reply just now. Please try again." });
  } catch {
    return json({ error: "Invalid request. Please try again." }, 400);
  }
};
