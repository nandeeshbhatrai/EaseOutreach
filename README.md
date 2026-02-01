# Outreach MVP

Lightweight personalized outreach/message generator MVP.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

3. Open http://localhost:3000 in your browser, paste a profile like:

"Jane Doe, CEO at ExampleCorp" and click Generate.

Notes

- This MVP uses rule-based templates in `templates/templates.json` and a simple Express API at `/api/generate`.
- Replace with real inference/LLM integration behind a paid gate when you have revenue.

Deploying (Vercel)

1. Install the Vercel CLI (optional) and log in:

```bash
npm i -g vercel
vercel login
```

2. Deploy (from repository root):

```bash
vercel --prod
```

The included `vercel.json` is a minimal guide; you may prefer to deploy the static frontend (Vercel/Netlify) and host the small Express API as serverless functions.

Files of interest

- `server.js`: Express server and API mounting
- `api/generate.js`: rule-based message generator
- `templates/templates.json`: editable templates (admin UI: `/admin.html`)
- `public/pay.html`: demo checkout page using the mock `/api/checkout/create-session`

