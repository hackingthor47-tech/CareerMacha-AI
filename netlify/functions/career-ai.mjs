// CareerMacha V2: secure server-side Gemini proxy. Never expose GEMINI_API_KEY in frontend files.
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
});
const safeObject = (value) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  try { return JSON.parse(JSON.stringify(value)); } catch { return {}; }
};

export default async (request) => {
  console.log("[career-ai] invoked", request.method);
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("[career-ai] GEMINI_API_KEY is missing in this deploy context");
    return json({ error: "GEMINI_API_KEY is missing in Netlify environment variables." }, 503);
  }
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
    const requestedTamil = body.language === "ta" || /[\u0B80-\u0BFF]/.test(message) || /\b(naan|enakku|enna|epdi|eppadi|venum|pidikkum|theriyala|puriyala|pannu|pannunga|irukku|irukken|aagum|aachu|kathukanum|padikanum)\b/i.test(message);
    const languageInstruction = requestedTamil
      ? "LANGUAGE: Reply in natural Tanglish: Tamil spoken language written using English/Latin letters, with English technical terms kept in English. Do NOT reply in Tamil script. This applies even if the student's speech recognition transcript is Tamil script."
      : "LANGUAGE: Reply in clear, natural English. Do not switch to Tamil unless the student asks.";
    const context = { profile, discoveryAnswers: answers, recentConversation: history };
    const prompt = `You are Macha, a warm, practical career exploration companion for college students in India.\n\n${languageInstruction}\n\nCORE RULES:
- Be friendly, clear, encouraging, and realistic. Explain technical terms simply.
- Personalise guidance using course, year, profile, Discover answers and recent chat when available. Never invent missing details.
- Give practical, low-cost next steps suitable for a college student.
- Do not guarantee jobs, placements, salaries, internships or admissions. Do not present the assessment as a scientific personality test.
- Do not invent current vacancies, scholarships, deadlines, fees or official eligibility rules.
- Ask at most one focused follow-up question when genuinely needed. Keep answers concise and structured.

STUDENT CONTEXT:
${JSON.stringify(context).slice(0, 4500)}

LATEST STUDENT MESSAGE:
${message}

Respond helpfully to the latest message.`;

    const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent";
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: 1200 } }),
      signal: AbortSignal.timeout(30000)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error("[career-ai] Gemini API error", response.status, data?.error?.status || "unknown", data?.error?.message || "No provider message");
      return json({ error: `Gemini API returned HTTP ${response.status}. Check Function logs for provider details.` }, 502);
    }
    const reply = data.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("").trim();
    if (!reply) {
      console.error("[career-ai] Gemini returned no text", data?.promptFeedback?.blockReason || "no block reason");
      return json({ error: "Gemini returned an empty response. Please try again." }, 502);
    }
    console.log("[career-ai] Gemini response received", data.modelVersion || "model version unavailable");
    return json({ reply });
  } catch (error) {
    console.error("[career-ai] request processing error", error?.message || "unknown error");
    return json({ error: "The AI request could not be processed. Check the Function logs." }, 500);
  }
};
