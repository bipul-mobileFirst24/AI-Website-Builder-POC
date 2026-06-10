# AI Website Builder

Describe your business in plain English and instantly generate a complete landing
page — hero, features, FAQs, and SEO metadata — then **export it to React or
Next.js code with one click**.

**Stack:** React (Vite) + Tailwind CSS · Node/Express + OpenAI · MongoDB

![status](https://img.shields.io/badge/status-POC-blue)

## What it does

1. **Enter a business description.**
2. **AI generates** structured landing-page content:
   - Hero section (headline, subheadline, CTA)
   - Features section (4 benefit-driven cards with icons)
   - FAQs (5 Q&A pairs)
   - SEO metadata (title, meta description, keywords) with a live SERP preview
3. **Live preview** renders the page exactly as it will be exported.
4. **One-click export** downloads a `.zip` containing ready-to-run **React** and
   **Next.js** code (Tailwind-styled, content baked in).

Generated sites are persisted to MongoDB when a database is available; the app
degrades gracefully (in-memory, no persistence) when it is not.

## Project structure

```
.
├── client/        # React + Vite + Tailwind frontend
│   └── src/
│       ├── components/   # DescriptionForm, Preview, SeoPanel, Icon
│       ├── export/       # code templates + zip exporter (JSZip)
│       ├── api.js        # backend client
│       └── App.jsx
├── server/        # Express + Mongoose + OpenAI backend
│   └── src/
│       ├── routes/sites.js
│       ├── services/openai.js
│       ├── models/Site.js
│       └── index.js
└── package.json   # root scripts (run both apps together)
```

## Prerequisites

- Node.js 18+ (tested on Node 22)
- An OpenAI API key (optional — the app falls back to deterministic **mock**
  content when no key is set, so you can develop/test without API credits)
- MongoDB (optional — runs without it, but generated sites won't be saved)

## Setup

```bash
# 1. Install everything (root + server + client)
npm run install:all

# 2. Configure the backend
cp server/.env.example server/.env
#   then edit server/.env and set OPENAI_API_KEY (and MONGODB_URI if you have one)

# 3. (optional) start MongoDB, e.g. via Docker:
docker run -d --name mongo -p 27017:27017 mongo:7
```

## Run

```bash
# Runs the API (http://localhost:5000) and the client (http://localhost:5173) together
npm run dev
```

Then open http://localhost:5173.

You can also run them separately:

```bash
npm run dev:server
npm run dev:client
```

## Configuration

### `server/.env`

| Variable         | Default                                       | Description                                  |
| ---------------- | --------------------------------------------- | -------------------------------------------- |
| `PORT`           | `5000`                                         | API port                                     |
| `CLIENT_ORIGIN`  | `http://localhost:5173`                        | Allowed CORS origin(s), comma-separated      |
| `MONGODB_URI`    | `mongodb://localhost:27017/ai_website_builder` | MongoDB connection string                    |
| `OPENAI_API_KEY` | _(unset → mock mode)_                          | OpenAI API key                               |
| `OPENAI_MODEL`   | `gpt-4o-mini`                                  | Chat model used for generation               |

### `client/.env`

| Variable       | Default          | Description                                            |
| -------------- | ---------------- | ----------------------------------------------------- |
| `VITE_API_URL` | _(empty)_        | Backend base URL. Empty → use the Vite dev proxy `/api`. |

## API

| Method | Endpoint          | Description                                            |
| ------ | ----------------- | ----------------------------------------------------- |
| `POST` | `/api/generate`   | Body `{ businessDescription }` → generated content     |
| `GET`  | `/api/sites`      | List recently generated sites (newest first)          |
| `GET`  | `/api/sites/:id`  | Fetch a single saved site                             |
| `GET`  | `/api/health`     | Service status (db + ai mode)                          |

## Export format

Downloading produces `<business>-export.zip`:

```
react/    LandingPage.jsx   + README.md
nextjs/   page.jsx          + README.md   (includes Next.js metadata export)
content.json
```

Each file is self-contained and uses only Tailwind utility classes — drop it into
a fresh Vite/Next.js + Tailwind project and run.
