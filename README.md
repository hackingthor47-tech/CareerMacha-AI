# CareerMacha AI — V2 Development

A bilingual (English + Tamil) student career exploration website. This branch is the V2 development version; keep the `main` branch as the stable V1 release.

## V2 features
- Responsive landing page and student profile
- 8-question career discovery assessment
- Exploratory career direction suggestions and starter 30-day roadmap
- Macha chat with Gemini-powered replies through a Netlify Function
- Personalisation using profile details, Discover answers, and recent chat context
- Tamil and English interface, localized quick prompts and chat input hints
- Tamil speech recognition (`ta-IN`) in Tamil mode, with continuous capture and a stop control (Chrome/device support required)
- English speech recognition (`en-IN`) in English mode
- Gemini replies in English for English messages and Tanglish (Tamil in Latin letters, with English technical terms) for Tamil/Tanglish messages
- Built-in fallback guidance in Tanglish when Tamil mode is selected
- Text-to-speech speaker button on Macha replies; Tanglish uses an Indian English browser voice as a practical fallback (pronunciation varies by installed voice)
- Safe Netlify Function diagnostics for missing keys and Gemini HTTP errors; secrets and student prompts are not written to logs

## Run locally
1. Install Node.js LTS from https://nodejs.org/
2. Install Netlify CLI if needed: `npm install -g netlify-cli`
3. In the project folder run: `npx netlify dev`
4. Open the local URL shown by Netlify CLI (usually `http://localhost:8888`).

For Gemini replies locally, set `GEMINI_API_KEY` in your local Netlify environment or use a local `.env` file that is **not committed**. The browser-only fallback guidance remains available if the function cannot be reached. Tamil mode uses Tanglish fallback replies.

## Deploy V2 with GitHub + Netlify
1. Upload/commit the contents of this project into the GitHub branch `v2-development` (not `main`).
2. In Netlify, enable branch deploys and configure `v2-development` as a branch deploy, or create a separate Netlify test site connected to this branch.
3. Add an environment variable named `GEMINI_API_KEY` in the Netlify site's environment variables.
4. Trigger a deploy of `v2-development`.
5. Open the V2 deploy URL and test profile, Discover, roadmap, chat, microphone and speaker controls.

The project config enables the Gemini endpoint for V2. If the key is missing or the provider is unavailable, Ask Macha falls back to built-in guidance.

## Gemini API key safety
- Get an API key from https://aistudio.google.com/app/apikey and review current model availability, pricing and quota limits.
- Store the key only in Netlify Environment Variables as `GEMINI_API_KEY`.
- Never paste the key into `index.html`, `js/config.js`, GitHub, screenshots, or public messages.
- Free-tier limits vary and are not unlimited. Monitor usage before sharing widely.

## Important limitations
- Profile, assessment answers and progress are stored in the current browser using `localStorage`; V2 does not yet have student accounts or cross-device sync.
- Career suggestions are exploratory guidance, not a validated psychometric test or a guarantee of employment.
- Browser speech recognition and speech synthesis support varies by browser, operating system and installed voices. Chrome on desktop is a good first test; microphone permission is required for speech input. Tamil speech recognition uses the browser's `ta-IN` language pack where available. Tanglish TTS is read with an Indian English voice and may not sound like a native Tamil speaker.
- Before sharing with a large group, add appropriate abuse protection/rate limits and review privacy practices. Do not ask students to enter sensitive personal information.

## Project structure
```text
CareerMacha-AI-2-development/
├── index.html
├── css/style.css
├── js/config.js
├── js/app.js
├── netlify/functions/career-ai.mjs
├── netlify.toml
└── README.md
```
