# AI.prompt.md – Vibeguard Project Issues & Improvement Prompts

## Project Overview
Vibeguard is a web‑based security scanner (frontend + backend) that analyzes code for vulnerabilities, uses MongoDB for storing scan history, and optionally integrates OpenAI for AI‑powered analysis.

---

## 🐛 Problems Faced (Chronological)

### 1. VS Code GitHub Authentication Failure
- **Issue:** When passing an API key, VS Code failed to authenticate with GitHub.
- **Root cause:** Not a firewall issue (UFW was inactive). The token was either missing scopes, expired, or VS Code proxy settings interfered.
- **Status:** Resolved by using GitHub OAuth extension instead of manual tokens.

### 2. Firewall Configuration (UFW inactive)
- **Issue:** Initially thought firewall was blocking, but `sudo ufw status verbose` showed `Status: inactive`.
- **Lesson:** Always verify service state before troubleshooting.

### 3. npm Command Not Found
- **Issue:** `node -v` worked, but `npm -v` returned `command not found`.
- **Cause:** Node.js installed without npm (common on Debian/Parrot).
- **Fix:** `sudo apt install npm -y` or reinstall Node.js from NodeSource.

### 4. Folder Navigation with Spaces
- **Issue:** Project folders had spaces (e.g., ` vibeguard2`) or special characters.
- **Errors:** `cd: No such file or directory`, `zip: name not matched`.
- **Solution:** Use quotes or escape spaces: `cd " vibeguard2"` or `cd\ vibeguard2`.

### 5. MongoDB Authentication Failure
- **Error:** `MongoServerError: bad auth : authentication failed` (Atlas).
- **Cause:** Wrong username/password in `.env` connection string.
- **Fix:** Reset credentials in MongoDB Atlas, update `.env`, restart server.

### 6. Cannot GET / (Express route missing)
- **Issue:** Server running, MongoDB connected, but visiting `localhost:5000` returned `Cannot GET /`.
- **Cause:** No static file middleware or root route defined.
- **Fix:** Added `app.use(express.static(__dirname))` and/or `app.get('/', ...)`.

### 7. "Analyze Code" Button Not Working
- **Issue:** Button click did nothing.
- **Diagnosis:** Button existed (`id="analyze-btn"`), but event listener in `scan.js` was broken or not loaded.
- **Fix:** Replaced `scan.js` with a minimal working version, ensured script tag loads after DOM.

### 8. Scan History Not Showing
- **Issue:** After scanning, history list remained empty.
- **Possible causes:**
  - Scan results not saved to MongoDB.
  - `/api/history` endpoint missing or not returning data.
  - Frontend not fetching/rendering history.
- **Current status:** Partially fixed – endpoint added; need to verify database writes.

### 9. Zip Command Errors
- **Issue:** `zip -r archive.zip vibeguard2` → `name not matched`, zip empty.
- **Cause:** Running from `~` instead of `~/Videos`, and folder name mismatch.
- **Fix:** `cd ~/Videos` then `zip -r vibeguard2.zip " vibeguard2"`.

---

 Prompts for Improving the Vibeguard Project

Use the following prompts to guide AI‑assisted improvements. Each prompt focuses on a specific area.

 Prompt 1 – Stabilize Backend API
> *“Refactor the Express server to include proper error handling, validation for `/api/analyze` and `/api/history`, and ensure all routes return consistent JSON. Add logging for debugging.”*

 Prompt 2 – MongoDB History Storage
> *“Modify the `/api/analyze` endpoint to save each scan result (code snippet, analysis text, issues array, score, timestamp) into a MongoDB collection named `scanresults`. Also implement a GET `/api/history` that returns the last 50 entries sorted newest first.”*

 Prompt 3 – Frontend History Display
> *“Update `scan.html` and `scan.js` to fetch history from `/api/history` on page load and after each successful scan. Display the history in a clean list or cards, showing timestamp, summary, and a ‘view details’ button.”*

 Prompt 4 – Integrate Real AI Analysis
> *“Replace the mock analysis in `/api/analyze` with a call to OpenAI’s GPT‑3.5‑Turbo. Pass the user’s code and ask for a security report (issues found, risk level, suggestions). Handle API key via `.env` and add a loading state.”*

 Prompt 5 – Security Hardening
> *“Add input sanitization and rate limiting to `/api/analyze`. Prevent large payloads (>10KB). Store only necessary data in MongoDB. Use Helmet.js and CORS properly.”*

Prompt 6 – Fix Deployment & Packaging
> *“Create a bash script that zips the entire project (excluding `node_modules`, `.env`, and log files) into `vibeguard-deploy.zip`. Include a `setup.sh` to install dependencies and set up `.env` from template.”*
 Prompt 7 – Add Testing Suite
> *“Write unit tests for the `/api/analyze` endpoint using Jest or Mocha. Mock MongoDB and OpenAI. Also add a simple frontend test to verify the button triggers the fetch.”*

  Prompt 8 – Documentation Generation
> *“Generate a `README.md` with setup instructions, environment variables (.env example), API endpoints, and how to run the project in development/production modes.”*

---

## 🎯 Next Steps (Recommended Order)

1. **Fix history persistence** – ensure scans are saved to MongoDB.
2. **Add real OpenAI analysis** – replace mock with GPT.
3. **Improve frontend UX** – show loading spinner, error messages, history refresh.
4. **Create deployment package** – zip script + setup instructions.
5. **Write tests** – avoid regressions.

---

## 📎 Appendix – Useful Commands

| Action | Command |
|--------|---------|
| Start server | `node server.js` or `npm run dev` |
| Test MongoDB connection | `node test-mongo.js` (see previous examples) |
| Check saved scans | `mongosh` → `use vibeguard` → `db.scanresults.find().pretty()` |
| Zip project (correctly) | `cd ~/Videos && zip -r vibeguard.zip "Vibe-Graud-html-css-js-project.-main"` |

---

*Generated on 2026-05-27 as a record of problems and prompts for future development.*
