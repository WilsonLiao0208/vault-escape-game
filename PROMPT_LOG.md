# Generative AI Use: Prompts and Revision History

- **AI tool used to build the game:** Claude Code (model: Claude Opus 5.5), inside VS Code.
- **AI used inside the game:** the Claude API (`claude-opus-5-5`), called from `server.js` for the AI Coach and the AI bonus questions.
- **Date:** 2026-12-22

## 1. Prompts given to the AI tool (in the order given, original wording)

| # | Prompt (original) | What the AI changed |
|---|---|---|
| 1 | 一樣是期末考，然後程式碼要有所以在寫的時候vscode裡要有，要跟商務創新有關幫我讀取桌面上的229098和229097還有229101，然後我自己還想加一個遊戲主題架構然後流程圖還有介紹一下這個遊戲是幹嘛的變成一個pdf，然後還要找有關這個遊戲的至少3筆最多5筆的文獻資料也一併放進pdf | Read the three photos of the assignment slides (the six tracks, the track A/B description, and the minimum requirements). Created the project folder and opened it in VS Code. Designed a business-innovation game with five levels. Wrote `Code.gs` and the first `Index.html`. Checked the references with Crossref and OpenAlex. |
| 2 | 然後歷史紀錄要傳到google app script | Each finished level is saved to the Attempts sheet through Apps Script (`saveAttempt`). Players can read the records (`listAttempts`) and edit them (`updateReflection`). |
| 3 | 然後我們選B | Confirmed Track B, AI Educational Games: choose a level, answer scenario questions and see the ending. |
| 4 | 然後我希望完也要有操作步驟 | Added step-by-step instructions to the game's How to play page, to the README and to the PDF. |
| 5 | 遊戲要確定完整，然後要做的有趣漂亮，然後我希望還是可以用本地端跑 | Gameplay: added a game HUD (cash, customers, reputation) with animated changes, streaks, stars, a level map with locks, an illustrated ending scene, a Next level button and a campaign-complete ending.<br>Local run: added `server.js`, so the game runs at http://localhost:3220.<br>Bug fix: a lock bug that left locked levels clickable. |
| 6 | 希望也可以接到我的API KEY | Added the AI Coach (personal feedback) and the AI bonus question. Both use the Claude API on the local server. The key is read from `.env` and never sent to the browser. |
| 7 | 遊戲要有中英文介面 | Added an EN / 中文 switch. All interface text, the 20 questions, the feedback and the endings are available in both languages. |
| 8 | 英文要正確的 | Proofread all English text: block names as Osterwalder uses them ("Value Propositions"), articles and plurals, and awkward options (for example, "pricing below rivals"). |

## 2. Prompts used inside the game (sent to Claude by `server.js`)

**AI Coach (system prompt):**
> You are Coach Mia, a friendly mentor in an educational business-innovation game for university students. Write in {simple, correct English | Traditional Chinese as used in Taiwan}, about 60 to 110 words (or 100 to 180 Chinese characters), no headings, no lists. Explain the idea behind the missed questions using the named framework, and end with one practical tip. Only refer to the scenarios given. If nothing was missed, congratulate the player and suggest how to apply the framework in a real company.

**AI bonus question (system prompt, with a JSON schema for the output):**
> You write multiple-choice questions for an educational business-innovation game about a fictional drink startup called NovaCup. Write one new scenario question in {language} that tests the named framework. Give exactly four options, one clearly correct according to standard textbook definitions of the framework, and three plausible but wrong. answer is the 0-based index of the correct option. explanation is one or two sentences. Do not mention real companies or people.

## 3. Revision history

| Version | Changes |
|---|---|
| v1 | Apps Script game: 5 levels × 4 scenario questions, endings, Attempts sheet (create / read / update), and accuracy and score charts. |
| v2 | Local server (`server.js`) that can forward the history to Apps Script (`doPost` added to `Code.gs`). Claude AI Coach and bonus question. Visual redesign: HUD, level map, stars and ending scene. Fixed locked levels being clickable. |
| v3 | Bilingual interface (English / 繁體中文) for all text and questions. |
| v4 | Proofread the English. Fixed the founder name being invisible (white text on white) and correct answers looking faded after a choice. |

The git history of this folder (`git log`) records the committed versions.
