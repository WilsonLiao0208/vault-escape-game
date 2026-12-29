# 金庫大逃脫 – Financial Data Stealth Game

Track B (AI Educational Game) final project. $5 million has vanished from **NovaBank**, a fictional bank, and a thief called **Shadow** has locked every vault. The player is **Agent Nova**, who hangs from a ceiling cable, dodges lasers and security drones, and collects clue files. The questions apply data analytics to finance: loans, transfers, customer risk, trading and investment reports. The interface works in English and Traditional Chinese.

| Mission | Title | Topic | Story | Time limit |
|---|---|---|---|---|
| 1 | The Fake Loan Files | Financial Data Basics | The AI approved loans that nobody can repay | 150 s |
| 2 | The 3 a.m. Transfer | Cleaning Financial Data | Someone messed up the bank records | 140 s |
| 3 | Who Owns Account K-17? | Transforming Financial Data | Find the owner of a nameless account | 135 s |
| 4 | Shadow's Next Move | Levels of Financial Analytics | What happened, why, what next, what to do | 130 s |
| 5 | The Perfect Fund Report | Statistical Thinking in Finance | Is the director's result real or luck? | 125 s |
| 6 | The Midnight Transfer | All five topics (mixed) | Stop $50 million from leaving | 150 s |

**How a mission runs**
1. **Story:** a recap of the case so far, then a talk with Coach Mia (it can be skipped).
2. **Stage:** find four clue files and leave through the exit hatch. In each file the player taps the odd row, and Mia explains the idea behind it. A wrong tap costs nothing.
3. **Questions, after the escape:** four multiple-choice questions and one short answer. Each multiple-choice question matches one clue file, and **Look at the clue** shows the hint again. There is no time limit.
4. **Ending:** what the evidence means and where the case goes next.

Mission 6 opens when missions 1–5 are all cleared (50% or more). Each run takes one clue and its question from each of four random topics.

Each of missions 1–5 has four questions: two adapted from the author's NotebookLM data quiz and rewritten as finance cases, and two new ones on the same topic.

**Short answer:** one per topic; Mission 6 picks a topic at random. With a Claude API key, Claude marks the answer by its meaning (`/api/ai/grade`). Without a key, or if the call fails, the page checks for key words.

## Controls
| Key | Action |
|---|---|
| W A S D or arrow keys | Move along the cable (left, right, up, down) |
| J or Space | Stun pulse: stops nearby drones for 4 seconds |
| E (or J next to a terminal) | Open a clue file |
| 1–4 or click | Choose a row in a clue file, or answer a question |
| Q / R | Use a power-up: Time Freeze / Invisibility Cloak |
| Esc | Pause |

On a phone, use the on-screen joystick and the Action button.

## Characters

The home page introduces the three characters: **Agent Nova** (the player, drawn in the chosen look), **Coach Mia** (tells the story, explains every clue and answer; gives AI feedback when a Claude API key is set) and the **security drone** (its light beam costs 5 seconds, touching it costs 12 HP, a stun pulse stops it for 4 seconds).

## Title screen

The game opens with an animated title screen: the room photos pan, zoom and fade into each other, lasers sweep, a drone patrols and the agent drops in on the cable. Press any key or tap to continue. The mission card on the home page keeps the same moving background.

## Photos and 3D view

The five rooms and the character cards use real photos from [Pexels](https://www.pexels.com/license/) (free to use, no attribution required). Pexels photo IDs: rooms 20540999, 4508751, 3735741, 28501318, 19699979; Agent Nova 9944901 (also Agent A, background removed); Agent B 6690064, Agent C 6422046, Agent D 21923132 (right-hand worker), Agent E 2468339 (all with the background removed); Coach Mia 9304682; drone 529598. The photos are embedded in `Index.html` (WebP), so the game still runs offline and on Apps Script.

The room photo moves slightly with the agent, the mouse and the phone's tilt (parallax), so the room feels like a real space. With reduced motion turned on, the photo stays still.

## Agent name

Everyone plays on their own, so each person types their own agent name on the Missions page: an English name or a nickname (for example **Amy** or **Bear**) that the teacher and classmates will recognise. Do not use a name a classmate already uses, or the records will mix (capital letters do not matter). Use the same name every time: progress, unlocked missions and records are kept under that name. Do not use your student ID, phone number or other personal details, because everyone can see the names on the Records page and the records are saved to Google Sheet. Up to 40 characters. The name is kept only while the browser tab is open; after closing the tab, or after pressing **Log out** next to the name box, the next player types their own name.

## Choose your agent

The agent is a real person cut out of a photo. Pick one of five agents in 選擇特務 / Choose your agent; each wears different clothes: A black suit, B climbing harness, C protective suit, D safety vest and helmet, E sportswear. The choice is saved in the browser. (Older versions used a drawn agent with outfit options; that drawing is now only a fallback.)

## Ending talk

When a mission ends, the ending screen shows the mission room with your agent on the cable and Coach Mia (a cut-out of Pexels photo 9304682). They talk about the result and, after a pass, about what the evidence shows; click **Next** to go on, and **Replay** to hear it again. What they say depends on the result: 100%, 75% or more, 50% or more, below 50%, caught by security, or out of time. The lines use your agent name, the mission's framework and your score. This works without an API key; the optional AI Coach feedback below still needs one.

## Agent look (old, fallback)
On the home page, choose Agent Nova's outfit (stealth suit, classic suit, lab coat, leather jacket or neon tech suit), hair style, hair colour, skin tone and accessory, or press **Random look**. The preview updates at once, the choice is saved in the browser, and it does not change the score or the cloud record.

## AR mode
Press **AR: off** under the game to switch it on. The game asks for camera access and shows the live camera view as the background of the vault, so the lasers, drones and terminals float over your real room. The rules and scoring do not change, and the camera image is not saved or sent anywhere. Press the button again, or leave the mission, to turn the camera off.

Browsers only allow the camera on a secure page: `http://localhost` on the same computer, or an `https://` address. A phone that opens the game through the computer's network address (`http://192.168.x.x:3220`) cannot use AR mode unless the game is served over HTTPS.

## Background music
Original music, synthesized live in the browser (Web Audio). There are no audio files and no copyrighted songs.
- Menus, records and How to play: a quiet spy-noir loop in D minor.
- Mission briefing: a low pulse only. When the mission starts: a tense heist beat at 120 BPM.
- Hurry: when time is 20 s or less, or HP is 30 or less, the beat speeds up and adds a high arpeggio.
- Quiz and pause: the music goes softer and muffled, so the question is easy to read.
- Ending: a short rising sting after an escape, a falling one after a fail, then a calm loop under the ending talk.
- The **♪ Music** button at the top turns music on or off on every page (saved in the browser). The **Sound** button in a mission still controls sound effects only.
- Browsers start sound only after the first click or key press, so the music begins then.

## Rules, warnings and hints
- HP starts at 100. Each mission has its own time limit.
- Laser beam: −15 HP. A blinking dashed line means the beam is about to switch on.
- Security drone: −12 HP if touched. Drone light beam: −5 seconds if it spots you.
- Floor sensor: −10 HP if you touch the floor.
- Clue file: +10 HP and +10 seconds.
- Correct answer: +$1 million recovered, more clients helped and more bank trust. A wrong answer lowers clients helped, bank trust and the score, but not HP or time.
- Power-ups: every 2 clue files earn one at random. **Time Freeze** (Q) switches the lasers off for 3 seconds; the **Invisibility Cloak** (R) hides the agent from drones (no contact damage, no light beam) for 5 seconds.
- Questions and answer choices are shuffled every run. Answers are saved with the original question number and letter (Mission 6 uses mission-question, e.g. `3-2:B✓`), so records stay comparable.
- Open all four clue files, then escape through the exit hatch. If HP or time reaches zero, the run fails ("Caught by Security" or "Out of Time"). It is not scored or saved, and Play again goes straight back to the stage.
- On-screen hints explain each warning when it first happens. Examples: "Warning: laser ahead!", "Clue file in range: press E to open it." and "20 seconds left – hurry!".

## Core features
1. **Mission select**: a mission map with locks, stars (18 in total) and campaign progress. A mission unlocks when the player scores at least 50% on the mission before it; Mission 6 needs missions 1–5.
2. **Action stage**: a canvas side view with five illustrated rooms, an animated agent, lasers, drones, a timer, HP, warnings and sound effects.
3. **Story, clues and questions**: a continuing case, a clue file for every question, and instant feedback from Coach Mia.
4. **Ending**: an ending and stars based on the score, plus a review of every answer.
5. **Cloud records**:
   - Every completed mission is saved as a new row in a Google Sheet (create).
   - The Records page lists all attempts (read).
   - Reflections can be edited later (update).
6. **Charts and leaderboard**: accuracy by mission (average and best), the score trend, and a class leaderboard ranked by total stars, then missions cleared, then average best score.
7. **AI Coach** (local server with an API key): Claude gives personal feedback on missed questions and writes an extra, unscored bonus question.
8. **Badges**: eight badges on the Missions page (First Mission, Perfect Run, Untouched*, Lightning Agent*, Gadget Pro*, Five Vaults, Final Heist, Star Collector). Badges marked * are kept in the browser; the rest come from the saved records.

## Files
| File | Purpose |
|---|---|
| `Code.gs` | Google Apps Script back end: `setup`, `doGet`, `listAttempts`, `saveAttempt`, `updateReflection`, and `doPost` for the local server |
| `Index.html` | The whole game: UI, action stage, question bank in both languages, and charts |
| `server.js` | Local server. It serves the game, saves history to Google Apps Script (or to `data/attempts.json`), and calls Claude |
| `.env.example` | Settings template: `ANTHROPIC_API_KEY`, `GAS_URL`, `GAS_TOKEN` |
| `PROMPT_LOG.md` | Generative AI prompts and revision history |

## Run locally
1. Install Node.js 20 or later.
2. Run `npm install` (or double-click `啟動.bat`).
3. Optional: copy `.env.example` to `.env` and fill in the keys. On Windows you can double-click `設定金鑰與GoogleSheet.bat` instead.
4. Run `npm start` and open http://localhost:3220.

Opening `Index.html` directly in a browser also works. In that case it runs in practice mode, and records stay in that browser only.

## Share with classmates (local server + link)
1. Start the game with `啟動.bat` and keep that window open.
2. Close the slides, then double-click `分享給同學.bat`. It runs a Cloudflare quick tunnel (`cloudflared`) and gets a link like `https://xxxx.trycloudflare.com`. `share_qr.py` then makes a QR code, writes the link and QR code into the cover and last slide of both decks, `金庫大逃脫_期末報告.pptx` and `金庫大逃脫_期末報告_英文版.pptx` (in the folder above), and opens a page with a large QR code.
3. Send that link to classmates. They play in the browser; the API key stays in `.env` on this computer and never goes to their browsers.
4. Keep both windows open while they play. The link changes each time you run the .bat.
- The AI Coach is capped at `AI_DAILY_LIMIT` calls per day (default 300) so a shared link cannot use up your credits.
- If the link shows Cloudflare "Error 1016", the quick-tunnel service has not set up the link yet. Close the window and run the .bat again, or wait a few minutes.
- A GitHub Pages copy (static) runs in practice mode only: no AI Coach and no Google Sheet, because a public page cannot hold the API key.

## Deploy to Google Apps Script (cloud history)
1. Create a Google Sheet. Open **Extensions → Apps Script**.
2. Paste `Code.gs`. Add an HTML file named `Index` and paste `Index.html` into it.
3. Run `setup` once and allow access. The **Execution log** shows `API_TOKEN`.
4. Go to **Deploy → New deployment → Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Copy the `/exec` URL.
5. The `/exec` URL is the online game. To let the local server save to the same sheet, put the URL in `GAS_URL` and the token in `GAS_TOKEN` in `.env`, then restart.

## Test case from the brief
Play Mission 1, open the four clue files, escape through the exit hatch, then answer four questions correctly and miss exactly one. Check that:
- the score is 80%, with 2 stars and the ending "Strong Evidence";
- a new row appears in the Attempts sheet;
- the Records chart shows 80% for Mission 1.
