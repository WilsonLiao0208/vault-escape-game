# Venture Quest – Business Innovation Challenge

Track B (AI Educational Game) final project. The player is the founder of **NovaCup**, a fictional drink startup, and leads it through five levels of business-innovation scenarios. The interface works in English and Traditional Chinese.

| Level | Title | Framework |
|---|---|---|
| 1 | Customer Discovery | Design Thinking |
| 2 | Business Model Design | Business Model Canvas |
| 3 | Test and Learn | Lean Startup |
| 4 | Find a Blue Ocean | Blue Ocean Strategy |
| 5 | Disrupt the Market | Disruptive Innovation |

## Core features
1. **Level select**: a level map with locks, stars and campaign progress. A level unlocks when the player scores at least 50% on the level before it.
2. **Scenario questions**: four scenarios per level. Each answer changes cash, customers and reputation, builds a streak, and gets instant feedback from Coach Mia.
3. **Ending**: an ending and stars based on the score, plus a review of every answer.
4. **Cloud records**:
   - Every finished level is saved as a new row in a Google Sheet (create).
   - The Records page lists all attempts (read).
   - Reflections can be edited later (update).
5. **Charts**: accuracy by level (average and best) and the score trend.
6. **AI Coach** (local server with an API key): Claude gives personal feedback on missed questions and writes an extra, unscored bonus question.

## Files
| File | Purpose |
|---|---|
| `Code.gs` | Google Apps Script back end: `setup`, `doGet`, `listAttempts`, `saveAttempt`, `updateReflection`, and `doPost` for the local server |
| `Index.html` | The whole game: UI, question bank in both languages, and charts |
| `server.js` | Local server. It serves the game, saves history to Google Apps Script (or to `data/attempts.json`), and calls Claude |
| `.env.example` | Settings template: `ANTHROPIC_API_KEY`, `GAS_URL`, `GAS_TOKEN` |
| `PROMPT_LOG.md` | Generative AI prompts and revision history |

## Run locally
1. Install Node.js 20 or later.
2. Run `npm install` (or double-click `啟動.bat`).
3. Optional: copy `.env.example` to `.env` and fill in the keys. On Windows you can double-click `設定金鑰與GoogleSheet.bat` instead.
4. Run `npm start` and open http://localhost:3220.

Opening `Index.html` directly in a browser also works. In that case it runs in practice mode, and records stay in that browser only.

## Deploy to Google Apps Script (cloud history)
1. Create a Google Sheet. Open **Extensions → Apps Script**.
2. Paste `Code.gs`. Add an HTML file named `Index` and paste `Index.html` into it.
3. Run `setup` once and allow access. The **Execution log** shows `API_TOKEN`.
4. Go to **Deploy → New deployment → Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Copy the `/exec` URL.
5. The `/exec` URL is the online game. To let the local server save to the same sheet, put the URL in `GAS_URL` and the token in `GAS_TOKEN` in `.env`, then restart.

## Test case from the brief
Play Level 1 and miss exactly one question (for example, answer A on question 2). Check that:
- the score is 75%, with 2 stars and the ending "Growing Venture";
- a new row appears in the Attempts sheet;
- the Records chart shows 75% for Level 1.
