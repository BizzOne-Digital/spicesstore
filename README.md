# Original Spices — MERN Stack

Converted from the original Next.js site into a full MERN application:

- `backend/` — Express + MongoDB API (products, orders, contact messages, discount signups, admin auth)
- `frontend/` — Vite + React storefront, same design/theme as before, plus an admin panel at `/admin`

The original Next.js app has been removed — this is now a clean MERN-only repo.

## Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in MONGO_URI, ADMIN_USERNAME/PASSWORD, JWT_SECRET, SMTP settings
npm run seed            # imports the 20 existing spices into MongoDB
npm run dev              # starts API on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm run dev              # starts site on http://localhost:5173
```

## Admin Panel

Visit `http://localhost:5173/admin/login` and sign in with the `ADMIN_USERNAME` / `ADMIN_PASSWORD` set in `backend/.env`.

From the admin panel you can:
- Manage products (add / edit / delete, mark featured, toggle stock)
- View orders and update their status (pending → confirmed → shipped → delivered / cancelled)

## Notes

- Orders and contact/discount signups still send emails via SMTP if `SMTP_HOST`/`SMTP_USER`/`SMTP_PASS` are set in `backend/.env`; otherwise they're logged to the console.
- The 15% automatic discount for orders over $100 is calculated server-side in `backend/routes/orderRoutes.js`.

## Deploying to Vercel (backend + frontend as two separate projects)

Both `backend/` and `frontend/` deploy as **independent Vercel projects** from the same repo — when importing the repo in Vercel, set each project's **Root Directory** to `backend` or `frontend` respectively.

### 1. Backend (`backend/` as its own Vercel project)

- **Root Directory:** `backend`
- **Framework Preset:** Other (no build step needed — it's a serverless API)
- Vercel auto-detects `backend/api/index.js` as the serverless function; `backend/vercel.json` rewrites every request to it so all `/api/*` Express routes work unchanged.
- **Environment Variables** (Project Settings → Environment Variables) — copy every key from `backend/.env.example`:
  - `MONGO_URI` — use a MongoDB Atlas cluster (not localhost) with Network Access set to allow Vercel's IPs (`0.0.0.0/0` is simplest)
  - `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `JWT_SECRET`, `JWT_EXPIRES_IN`
  - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
  - `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `OWNER_EMAIL`
  - `CLIENT_URL` — set this to your deployed **frontend** URL (e.g. `https://spice-route.vercel.app`) once you have it, so CORS allows it. Multiple origins can be comma-separated (e.g. for a preview + production URL).
- Deploy. Your API will be live at `https://<backend-project>.vercel.app/api/...`.
- Run the seed script once **locally** against the Atlas URI (`MONGO_URI=<atlas-uri> npm run seed` from `backend/`) to populate production data — Vercel serverless functions aren't meant for one-off scripts.

### 2. Frontend (`frontend/` as its own Vercel project)

- **Root Directory:** `frontend`
- **Framework Preset:** Vite (auto-detected — build command `vite build`, output `dist`)
- `frontend/vercel.json` adds a catch-all rewrite to `index.html` so client-side routes (`/shop`, `/admin`, etc.) work on direct load/refresh.
- **Environment Variables:**
  - `VITE_API_URL` — set to your deployed backend's API base, e.g. `https://<backend-project>.vercel.app/api`
- Deploy. Once live, go back to the **backend** project's `CLIENT_URL` env var and set it to this frontend URL, then redeploy the backend so CORS allows it.

### Order of operations

1. Deploy backend first (CORS `CLIENT_URL` can temporarily be `http://localhost:5173`)
2. Deploy frontend with `VITE_API_URL` pointing at the live backend
3. Update backend's `CLIENT_URL` to the live frontend URL and redeploy the backend
