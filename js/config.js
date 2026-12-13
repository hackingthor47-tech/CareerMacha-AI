// V2: Gemini requests are sent through the Netlify Function.
// Add GEMINI_API_KEY in Netlify Environment Variables before enabling public AI use.
window.CAREERMACHA_CONFIG = {
  AI_ENABLED: true,
  AI_ENDPOINT: "/.netlify/functions/career-ai"
};
