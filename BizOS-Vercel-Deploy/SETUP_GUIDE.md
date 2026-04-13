# AI Business OS — Setup Guide

A complete AI-powered business platform. Follow these steps to go from files to live website.

---

## Step 1 — Create a Supabase account (5 min)

1. Go to **https://supabase.com** → click "Start for free"
2. Sign up with Google or email
3. Click **"New project"**
4. Give it a name: `ai-business-os`
5. Set a database password (save it somewhere safe)
6. Choose region closest to you
7. Wait ~2 minutes for it to set up

---

## Step 2 — Set up the database (2 min)

1. In Supabase, click **"SQL Editor"** in the left sidebar
2. Click **"New query"**
3. Open the file `supabase_schema.sql` (in this folder)
4. Copy ALL the text and paste it into the SQL editor
5. Click **"Run"** (green button)
6. You should see "Success" — your database is ready

---

## Step 3 — Get your API keys (2 min)

1. In Supabase, click **"Settings"** → **"API"**
2. Copy these two values:
   - **Project URL** → looks like `https://abcdef.supabase.co`
   - **anon public key** → long string starting with `eyJ...`

---

## Step 4 — Add your keys to the project (2 min)

1. In this project folder, find the file `.env.example`
2. Make a copy of it and name it `.env`
3. Open `.env` and replace the placeholder values:

```
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY_HERE
```

---

## Step 5 — Deploy to Vercel (5 min)

Since you already have Vercel/Netlify:

### Option A — Vercel (recommended)
1. Go to **https://vercel.com** → New Project
2. Upload this entire folder OR connect your GitHub repo
3. In project settings, click **"Environment Variables"**
4. Add both variables from Step 3:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Click **Deploy** → your site is live in ~1 minute

### Option B — Netlify
1. Go to **https://netlify.com** → Add new site → Deploy manually
2. Run `npm run build` first, then drag the `dist` folder
3. In Site settings → Environment variables → add both keys
4. Redeploy

---

## Step 6 — Enable Google login (optional, 3 min)

1. In Supabase → **Authentication** → **Providers** → Enable **Google**
2. Follow the on-screen instructions to connect your Google account
3. Users can now log in with one click

---

## Step 7 — Connect Relevance AI (optional — makes AI features real)

1. Go to **https://app.relevanceai.com** → sign up free
2. Create 4 agents:
   - **Meeting Agent** — paste this prompt: *"You receive a meeting transcript. Extract all action items, assign owners based on who said they'd do it, set realistic deadlines, and return a formatted list plus a follow-up email draft."*
   - **Health Agent** — *"You receive client data including email response times, invoice status, and communication tone. Score the client 0-100 and explain the risk factors."*
   - **Contract Agent** — *"You receive contract text. Identify risky clauses, score overall risk 0-100, explain each issue in plain English, and suggest specific rewrites."*
   - **Chat Agent** — *"You are an AI business assistant. Answer questions about meetings, client health, contracts, and tasks. Be concise and actionable."*
3. Copy each agent's ID
4. Add to your `.env`:
```
VITE_RELEVANCE_PROJECT_ID=your_project_id
VITE_RELEVANCE_API_KEY=your_api_key
VITE_AGENT_MEETING=agent_id_here
VITE_AGENT_HEALTH=agent_id_here
VITE_AGENT_CONTRACT=agent_id_here
VITE_AGENT_CHAT=agent_id_here
```

---

## Running locally (for testing)

```bash
npm install
npm run dev
```
Then open http://localhost:5173

## Building for production

```bash
npm run build
```
This creates a `dist` folder — upload this to any host.

---

## What works right now

| Feature | Status |
|---|---|
| Login / Signup | Real (Supabase Auth) |
| Google OAuth | Real (after Step 6) |
| All data saved to database | Real (Supabase) |
| Dark / light mode | Real |
| All 8 pages | Real |
| AI meeting analyzer | Simulated (real after Step 7) |
| AI contract analyzer | Simulated (real after Step 7) |
| Client health scoring | Simulated (real after Step 7) |
| AI chat assistant | Simulated (real after Step 7) |

---

## Need help?

Message Claude and describe exactly which step you're stuck on.
