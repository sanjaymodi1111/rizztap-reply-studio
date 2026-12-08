# RizzTap Reply Studio

Never stuck on what to text. Paste a chat, pick a tone and a language, and get
three reply suggestions you can copy and send yourself. Built as a web app with
AI (Google Gemini) inside the product and AI used throughout development.

## What it does

- Paste any chat (most recent message at the bottom).
- Pick a tone: Flirty, Funny, Romantic, Friendly, Savage, Confident, Professional, Caring.
- Pick a language: English, Hindi or Hinglish.
- Get 3 short reply suggestions. Tap one to copy it. Nothing is ever sent for you.
- Works without an API key in a clearly labeled demo mode (sample replies), so the
  app never breaks even if the AI call fails or the key is missing.

## Run it locally

Requires Node.js 18 or newer. There are no npm dependencies to install.

```bash
node server.js
```

Open http://localhost:3000

To use real AI replies locally, set the key first:

```bash
export GEMINI_API_KEY=your_key_here
node server.js
```

Get a free Gemini API key at https://aistudio.google.com/

## Deploy to Vercel (what the course expects)

1. Push this folder to a GitHub repository.
2. In Vercel, import the repository. No build settings are needed:
   `vercel.json` routes `/api/suggest` to the serverless function and serves the
   landing page from `public/`.
3. In the Vercel project settings, add the environment variable `GEMINI_API_KEY`.
4. Vercel gives a preview URL. Point your real domain at the deployment
   (Vercel: Settings, then Domains).

## Project structure

```
server.js        Local dev server (Node, no dependencies). Serves the site and POST /api/suggest.
api/suggest.js   Vercel serverless function, same endpoint for production.
lib/suggest.js   Shared logic: prompt building, Gemini call, demo fallback.
public/          Landing page and app (index.html, style.css, app.js).
vercel.json      Routes for Vercel deployment.
.env.example     Environment variables to copy.
```

## Environment variables

| Variable        | Required | Purpose                                            |
| --------------- | -------- | -------------------------------------------------- |
| GEMINI_API_KEY  | No       | Enables real AI replies. Without it, demo mode.    |
| GEMINI_MODEL    | No       | Gemini model name (default gemini-2.0-flash).      |
| PORT            | No       | Local port (default 3000).                         |

## Privacy

The pasted chat is sent to the reply endpoint, used to build one AI request, and
is not stored anywhere. There is no account system and no database.
