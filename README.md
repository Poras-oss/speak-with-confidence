# AI Mock Interviewer

AI Mock Interviewer (a working name, set in `src/config/brand.ts`) is a voice-first AI mock interviewer for tech job-seekers. You speak your answers, the AI interviewer asks questions based on your resume and the job description, follows up when an answer is vague, and gives feedback that quotes what you said alongside a stronger version. It also reports speaking metrics (pace, filler words, pauses), generates short drills from weak spots, and can be used for everyday conversation practice.

## What the product does

- Add your resume and the job description
- Have a spoken, hands-free interview with an AI interviewer
- Get follow-up questions that push for specifics
- Receive feedback that quotes your own answers and offers a stronger version
- See speaking metrics: pace, filler words, and pauses
- Practice short drills generated from your weak spots

The primary audience is tech job-seekers. The secondary audience is anyone who wants to improve everyday conversational speaking.

## Voice engine

The interview runs as a hands-free conversation:

- Voice-activity detection in the browser decides when you start and stop speaking
- Groq Whisper transcribes each turn
- Gemini generates the interviewer's replies, which are streamed
- Kokoro produces the interviewer's speech on-device, with a fallback to the browser's built-in voices

## Key features

- Session history and streak tracking
- Resume-aware interview questions
- Browser-based experience with optional authentication

## Tech stack

- `React 19`
- `TypeScript`
- `Vite`
- `TanStack Router`
- `TanStack Start`
- `Tailwind CSS`
- `Clerk` for authentication
- `Cloudflare Workers` for hosting and `Cloudflare D1` for the database
- `Razorpay` for payments
- `Claude Haiku` (Anthropic) for questions, scenarios and reports
- `Gemini` for the live interviewer, and as the fallback when no Anthropic key is set
- `Groq Whisper` for speech-to-text

## Local Development

Install dependencies and start the app:

```bash
npm install
npm run db:local   # creates the local database
npm run dev
```

The dev server prices Premium as if you were in India. Set `DEV_COUNTRY=US` in `.env` to see another country.

## Environment

The project currently includes a placeholder Clerk key in `.env`:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_REPLACE_ME
```

Authentication is optional in the current landing flow. If Clerk is not configured, the primary CTA still routes users into the app.

For AI features, set `ANTHROPIC_API_KEY`, `GEMINI_API_KEY` and `GROQ_API_KEY` on the server. Without `ANTHROPIC_API_KEY`, questions and reports fall back to Gemini. Users can also paste their own Gemini key in Settings; it stays on their device.

## Hosting

Public settings for the live site are in `.env.production`. Prices and the country list are in `src/config/pricing.ts`. Secrets are set once in Cloudflare:

```bash
npx wrangler secret put GROQ_API_KEY
npx wrangler secret put GEMINI_API_KEY
npx wrangler secret put RAZORPAY_KEY_SECRET
```

Update the database tables, then build and publish:

```bash
npx wrangler d1 migrations apply mockaloud --remote
npm run build
npx wrangler deploy
```

## Status

This is an active browser app with a landing page, a hands-free voice interview flow, and feedback-driven practice loops.
