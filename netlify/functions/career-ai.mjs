// Server-side Gemini proxy. Keep GEMINI_API_KEY in Netlify environment variables.
// This function is optional in V1. The app's built-in guidance works without it.
export default async (request) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405, headers: { "Content-Type": "application/json" }
    });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: "AI is not configured. Add GEMINI_API_KEY in Netlify." }), {
      status: 503, headers: { "Content-Type": "application/json" }
    });
  }
  try {
    const body = await request.json();
    const message = String(body.message || "").slice(0, 3000);
    if (!message.trim()) return new Response(JSON.stringify({ error: "Message is required" }), { status: 400 });
    const safeProfile = body.profile && typeof body.profile === "object" ? body.profile : {};
    const prompt = `You are Macha, a kind, practical career exploration companion for students in India. Reply in the language the student uses (Tamil or English). Be encouraging but honest. Do not claim to diagnose personality, guarantee placements, or decide a student's future. Ask at most one useful follow-up question when needed. Give realistic next steps, mention trade-offs, and do not invent current vacancies, scholarships or deadlines. The student profile is: ${JSON.stringify(safeProfile).slice(0,1000)}. Student says: ${message}`;
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=" + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.7, maxOutputTokens: 700 } })
    });
    const data = await response.json();
    if (!response.ok) return new Response(JSON.stringify({ error: "AI provider request failed" }), { status: 502 });
    const reply = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("").trim();
    return new Response(JSON.stringify({ reply: reply || "I couldn't form a reply just now. Please try again." }), {
      status: 200, headers: { "Content-Type": "application/json" }
    });
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request" }), { status: 400 });
  }
};