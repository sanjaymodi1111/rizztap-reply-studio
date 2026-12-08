# Project Report: RizzTap Reply Studio

AI & Business Automation (DTP6823) - Makeup Assignment
Sanjay Modi, YLC27

## 1. The product

RizzTap Reply Studio is a web app that helps people who get stuck on what to
text back. The user pastes a chat they received, picks a tone and a language,
and gets three short reply suggestions. They copy the one they like and send it
themselves, in their own chat app. The app never sends anything on the user's
behalf.

Live product URL: [to be added after deployment]
GitHub repository: [to be added after the repo is created]

## 2. The user and the problem

The target user is a college student or young professional in India who chats on
WhatsApp or Instagram and often pauses on how to reply: a message from someone
they like, a tricky professional message, or a conversation in English they are
not fully comfortable with. Existing tools are either full AI chatbots or
English-only. This product is small on purpose: one job, done fast, in English,
Hindi and Hinglish, which is how the target user actually texts.

## 3. Features shipped

- Paste any chat (up to 3,000 characters).
- Eight tones: Flirty, Funny, Romantic, Friendly, Savage, Confident,
  Professional, Caring.
- Three languages: English, Hindi, Hinglish.
- Three reply suggestions per request, each with a one-tap copy button.
- Landing page with product positioning, how it works, tone list and a privacy
  section.
- Reliable fallback: if the AI key is missing or the AI call fails, the app
  clearly labels and serves demo replies instead of breaking.

## 4. How AI was used

Inside the product: every reply request goes to Google Gemini with a structured
prompt (chat, tone, language, and output rules: under 40 words, one reply per
line, respectful, no explanations). The response is parsed and cleaned before it
reaches the user.

In the development process: AI was used to design the product scope, generate
and review the code, draft the landing page copy and structure this report,
following the course's build-with-AI approach.

## 5. Architecture and production readiness

- Front end: static HTML, CSS and JavaScript (no framework, fast load).
- Back end: one endpoint, POST /api/suggest. It runs two ways from the same
  shared code: a zero-dependency Node server for local development
  (server.js), and a Vercel serverless function for production
  (api/suggest.js). Both call lib/suggest.js.
- Configuration by environment variables only (GEMINI_API_KEY, GEMINI_MODEL,
  PORT). No secrets in the repo (.env is git-ignored).
- Input validation and limits: tone and language are checked against allow
  lists, chat text is trimmed to 3,000 characters, request bodies are capped.
- Error handling: every failure path returns a clean JSON error or a labeled
  demo fallback, so the user never sees a broken page.
- No database by design: chats are used for one AI request and never stored.

## 6. Testing done

- Local server started with `node server.js` on Node 22.
- POST /api/suggest returns three replies in demo mode (verified with a Hinglish
  Flirty request).
- Empty input returns a clean validation error.
- Home page, stylesheet and script all serve correctly (HTTP 200).
- Path traversal attempt (/../server.js) is refused.
- Full page render checked visually in a browser: layout, cards, tool and tone
  grid all display as designed.

## 7. Deployment plan

1. Push the repo to GitHub.
2. Import it in Vercel (no build settings needed; vercel.json handles routing).
3. Add GEMINI_API_KEY in Vercel environment variables.
4. Connect a real domain in Vercel domain settings.
5. Submit the GitHub link and live URL on Shipped.money.

## 8. What maps to the evaluation criteria

- Product quality: one focused job, works end to end, never breaks (demo
  fallback), real AI replies when a key is set.
- UI/UX: single-screen tool, clear labels, responsive layout, one-tap copy.
- Production readiness: shared code for local and serverless, env-based config,
  input validation, capped payloads, clean error handling, no stored data.
