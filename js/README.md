# VibeGuard Backend (Phase 0)

## What this is
A production-style Express + MongoDB backend scaffold for **VibeGuard**.

Current Phase 0:
- Express server foundation
- MongoDB connection (Mongoose)
- Root route `/`
- Health route `/api/health`
- Placeholder scan endpoint `POST /api/scan` (returns 501)

## Tech used
- **express**: HTTP server + routing
- **mongoose**: MongoDB object modeling
- **dotenv**: load environment variables from `.env`
- **cors**: allow frontend to call the API during development
- **morgan**: request logging
- **cookie-parser**: cookie support (useful for auth later)
- **nodemon** (dev): auto-restart on file changes

## Setup
1. Ensure MongoDB is running locally.
2. Create/verify env file:
   - Copy `.env.example` to `.env` (already created in this scaffold).
3. Install dependencies:
   
```bash
   npm install
   ```

## Run
Development:
```bash
npm run dev
```

Production:
```bash
npm start
```

Expected terminal output:
- `✅ MongoDB Connected: <db_name>`
- `🚀 Server running on port 5000`
- `🌐 http://localhost:5000`

## Endpoints
- `GET /` -> returns server info
- `GET /api/health` -> returns `{ status: "ok", timestamp: ... }`
- `POST /api/scan` -> placeholder returns 501
