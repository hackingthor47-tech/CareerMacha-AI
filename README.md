# CareerMacha AI

A bilingual (English + Tamil) student career exploration website.

## V1 features
- Responsive landing page
- Student profile stored in the browser
- 8-question interactive career discovery assessment
- Rule-based career direction suggestions (works without an API key)
- Starter 30-day roadmap and task tracking
- Macha chat with built-in guidance
- Optional browser speech recognition (browser/device support required)
- Optional Gemini-powered chat through a Netlify Function

## Run locally
This is a static website with an optional Netlify Function.

1. Install Node.js LTS from https://nodejs.org/
2. Open a terminal in this project folder.
3. Run:
   ```bash
   npx netlify dev
   ```
4. Open the local URL printed in the terminal (usually http://localhost:8888).

You can also open `index.html` directly for the static assessment and built-in chat. The optional server function requires Netlify CLI.

## Deploy using GitHub + Netlify
1. Create a GitHub repository named `CareerMacha-AI`.
2. Upload all files and folders from this project (not the ZIP file itself).
3. Create a free account at https://app.netlify.com/ using GitHub.
4. In Netlify choose **Add new project → Import an existing project**.
5. Select GitHub and choose `CareerMacha-AI`.
6. Build settings:
   - Build command: leave blank
   - Publish directory: `.`
7. Deploy. Netlify will give you a public `*.netlify.app` URL.
8. Share that URL with your classmates.

## Enable Gemini AI (optional)
The site works without Gemini. To enable AI replies:
1. Obtain an API key from https://aistudio.google.com/app/apikey and review the current free-tier terms and quotas.
2. In Netlify open **Site configuration → Environment variables**.
3. Add `GEMINI_API_KEY` with your key as the value.
4. Trigger a new deploy.
5. In `js/config.js`, change `AI_ENABLED: false` to `AI_ENABLED: true`.
6. Commit and push that change to GitHub.

Never put the Gemini key in `index.html`, `js/config.js`, GitHub, or any public frontend file.

## Important V1 limitations
- Profile, assessment and progress are stored in the current browser using localStorage. They are not yet synced between devices and there is no account login in V1.
- Career suggestions are exploratory rules, not a validated psychometric test or a guarantee of employment.
- The Gemini free tier has model-specific quotas and can change. A shared public key/function can be abused; monitor quotas and restrict usage before inviting a large public audience.
- Browser voice recognition support varies. Chrome generally offers better support; microphone permission is required.
- Do not collect sensitive personal details. This version is an early pilot; test with a small group before wider use.

## Project structure
```text
CareerMacha-AI/
├── index.html
├── css/style.css
├── js/config.js
├── js/app.js
├── netlify/functions/career-ai.mjs
├── netlify.toml
└── README.md
```
