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
| 9 | 可以闖關的嗎也要有血量然後操作是WASD有點像一般攻擊然後人物背景要好看 | Planned an action stage with HP, W A S D movement, a basic attack and illustrated characters and rooms (see v5). |
| 10 | 我希望可以做得有點像不可能任務那樣潛行在空中，然後也要有時間限制，然後要有一個遊戲名稱然後遊戲名稱不能英文，也可以說碰到有甚麼警示或提示 | Built an original stealth game: the agent hangs from a ceiling cable over a pressure-sensitive floor. Added a time limit per mission, the Chinese game name 懸空密令, and on-screen warnings and hints for lasers, drones, the floor sensor, low HP and low time. |
| 11 | 繼續做下去 | Finished v5: tested all five missions in Edge (movement, floor sensor, lasers, drones, stun pulse, time-out, HP-out, saving and records), renamed the game everywhere, and updated the README. |
| 12 | 45714幫我讀取桌面上的這個然後要報告5~10分鐘然後我希望有12頁可以放操作手冊 | Read the photo of the suggested 12-slide outline and made a 12-slide presentation with an operating manual and a page-by-page speaker script. |
| 13 | 看遊戲能不能做成ar模式 | Added an AR mode: a button that puts the live camera view behind the game (camera passthrough), with a message when the camera is blocked or missing. |
| 14 | 可以選服裝那些然後人物可以真實一點嗎?然後已經連到google sheet了嗎 | Added an Agent look card (outfit, hair, hair colour, skin tone, accessory, random) and redrew the agent with adult proportions, shading, a detailed face and outfit details. Checked the Google Sheet link: no `.env` is set up yet, so local plays are saved to `data/attempts.json`. |
| 15 | 那能不能幫我從我一開始問的幫我對話截圖然後建一個WORD給我 | Built a Word file with the conversation as chat-style screenshots and a table of all prompts, rendered from the Claude Code transcript (text unchanged). |
| 16 | 我每問一句幫我更新一次截圖 | The Word file of the conversation is now rebuilt after every question. |
| 17 | 遊戲名字可以改白話一點嗎（選了「金庫大逃脫」） | Renamed the game from 懸空密令 to 金庫大逃脫 in the game, Apps Script, server, README, slides, PDF and speaker script. |
| 18 | 等等人物有好看嗎?然後有腳色介紹嗎 | Added a Characters section on the home page: Agent Nova (follows the chosen look), Coach Mia and the security drone, each with a portrait, role and key facts in both languages. |
| 19 | 然後臉跟眼睛那些都有喔 | Gave every face irises, pupils, highlights, eyelids, lashes and cheeks. In the portraits Nova wears the goggles on the forehead so the face shows. |
| 20 | 人物跟街景那些可以像真的嗎?不要那麼像遊戲 | Asked where realistic images should come from; the student chose AI-generated images. Canva ran out of AI credits after a few images, so real photos from Pexels (free licence) were used instead. |
| 21 | 就是有點像VR/AR | Added a parallax camera: the photo background shifts with the agent, the mouse and phone tilt, like looking into a real room. Agent and drones cast shadows on the room. |
| 22 | 然後做完開起來給我玩玩看 | Started the local server and opened the game. |
| 23 | 這上面跟下面的開始遊戲依樣嗎 | Explained that the top button opens the mission page and the card button starts a mission. Nothing changed. |
| 24 | 然後一開始能不能用動態畫面更像遊戲 | Added an animated title screen: the agent drops in on the cable, lasers sweep, a drone patrols with its searchlight, and the title appears. Any key or tap starts. |
| 25 | 就是背景會動 | The title screen and the mission card on the home page show the five room photos, slowly zooming, panning and fading into each other, with sweeping lasers and a patrolling drone. |
| 26 | 好然後這個可不可改成真的人,不要卡通 | Renamed the top button to 關卡 / Missions. Replaced the drawn agent with two real people cut out of Pexels photos (background removed with rembg): Agent A (black suit, rope climber) and Agent B (climbing harness). The player picks one in 選擇特務; the agent is used in the missions, the title screen and the preview. |
| 27 | 為甚麼我換新的不能選衣服那些 | Explained that a photo cannot be re-dressed and gave four options. |
| 28 | A | Added three more real agents in different clothes (protective suit on a zip line, safety vest and helmet, sportswear), so choosing an agent also chooses the clothes. Five agents in total. |
| 29 | 好，簡報跟PDF也換成真人版然後要更新GOOGLE那些八 | Updated the slides, the PDF and the speaker script to the real-person version with new screenshots. Added a light outline around the agent so the black suit shows on dark rooms. Apps Script must be re-pasted by hand (Code.gs and Index.html) and redeployed. |
| 30 | 然後PPT要好看一點 | Redesigned the slides: dark theme, photo cover and closing slide, the five agents on the features slide. |
| 31 | 然後遊戲要推波到GITHUB上面PPT也要加連結 | Pushed this folder to a public GitHub repository and added its link to the slides and the PDF. |
| 32 | 這中英文切換要改上面可以放在左上角然後小點不燃太醜了,然後第二個截圖能不能改號看一點圖也太醜了 | Moved the EN / 中文 switch to the top-left of the header and made it smaller. Replaced the cartoon figure in the logo with a vault-dial icon. Fixed a rare error in the moving title background. |
| 33 | 好，重拍截圖更新簡報跟PDF然後結局會有對話嗎 | Retook the screenshots with the new header and rebuilt the slides and the PDF. Explained what the ending screen shows. |
| 34 | (an API key pasted into the chat; removed from this log) | Did not use or store the key. Asked the user to revoke it and enter a new one only in `.env` through the setup file. |
| 35 | 好，結局改成真人對話場景 | Replaced the drawn NovaCup shop on the ending screen with a talk scene: the mission room photo, the chosen agent and Coach Mia (photo cut-out), three lines that change with the result, Next and Replay buttons, typing effect (off with reduced motion). Retook the screenshots and updated the slides and the PDF. |
| 36 | 這框框也要小一點太大也不耗看因為你看文字然後又有一大一小這樣不好看,能不能統一 | Made the header controls one size: the language switch, the history pill and the three navigation buttons are all 30 px pills with 13 px text. |
| 37 | 金鑰怎麼從新部屬了 | Explained how to delete the exposed key, create a new one, put it in `.env` and restart the server. No code change. |
| 38 | 然後特務代號也要跟大家和老師講一下要填什麼?要寫在說明李 | Added guidance for the agent name under the name box and as a highlighted section at the top of How to play: group and seat number (such as G3-07) or a nickname, the same one every time, no real name, student ID or phone number. Also added to the slides, the PDF, the speaker script and the README. |
| 39 | 不是每組要每一個人這個班上有16個仁 | Changed the agent name guidance from group and seat number to one name per person: an English name or a nickname that no classmate uses, the same one every time. Updated the game, the slides, the PDF, the speaker script and the README. |
| 40 | 存好了,然後代號這些幫我獨立一夜 | Restarted the local server with the new key and checked the AI Coach with one short test call. Gave the agent name its own slide (slide 10) and its own page in the PDF (section 6, with examples and common questions). |
| 41 | 所以填他們的英文名字GOOGLE sheet就能辨識嗎 | Explained that the agent name is saved in the Player column, so each classmate's rows can be found by name, and that the local server saves to the sheet only after GAS_TOKEN is set. |
| 42 | 那可以放在雲端嗎 / 還是我可以用本地端然後用github網址也有這個教練 | Explained that a GitHub Pages copy cannot hold the API key safely, so the AI Coach needs a server. |
| 43 | 所以我用本地端開往只給他們連就好了 | Added `分享給同學.bat` (Cloudflare quick tunnel link), allowed https same-site requests through the link, and added a daily AI call limit (`AI_DAILY_LIMIT`, default 300). |
| 44 | 那app script部屬還要放進來嗎 / 然後github我開了 / 然後遊戲有背景音樂嗎 | Explained that Apps Script is still the Google Sheet database, checked GitHub Pages, and checked sound: the game has synthesized sound effects but no background music. |
| 45 | 好，加背景音樂,要符合這個遊戲的不能隨便亂放 | Added original background music made in the browser: a spy-noir loop for menus, a tense heist beat for missions that speeds up when time or HP is low, softer music during quiz and pause, and win or fail stings at the ending. Added a ♪ Music on/off button at the top. |
| 46 | token我放好了 | Restarted the local server. Status now shows storage "Google Sheet", and reading the sheet works. |
| 47 | 好，重拍截圖更新簡報跟PDF跟講稿,然後ppt應該可以[…]用本地端給網址不要用github的然後qrcode也要 | Retook the screenshots and updated the slides, PDF and presenter script to v16. The slides now give the game link from the local server and a QR code instead of the GitHub link. (Part of the prompt is left out because it names a workplace.) |
| 48 | 可不可以用之前隨機的不要用[…]的 | Went back to the random Cloudflare link. `分享給同學.bat` now also runs `share_qr.py`, which writes the new link and QR code into the slides each time and opens a large QR page. The slides, PDF and script no longer show a fixed address. |
| 49 | 然後google sheet確定全不都連好了對八裡面還有一個index還要複製程式碼過去嗎 | Confirmed the local server reads and writes the Google Sheet; explained that pasting Index.html into Apps Script only updates the online /exec copy. |
| 50 | Index貼好了也部署了 …/exec 這是新的 | Checked the new web app: it serves the v16 game and reads the sheet with the same token. Pointed the local server at the new deployment. The browser tab still showed the old title because the Code.gs in Apps Script was older, so I copied the current Code.gs for pasting. |
| 51 | Code.gs貼好了也部署了 …/exec 這是新的 | Checked the web app again: the game and the sheet work, but the tab title is still the old name, so the deployment is not yet serving the new Code.gs. Listed what to check in Apps Script. |
| 52 | 改好了，我直接給你一個新的 …/exec | Checked the new web app: the tab title is 金庫大逃脫, the page is the v16 game, and it reads the sheet with the same token. Pointed the local server at it. |
| 53 | 然後apiket也接上了八 / 那ppt的內容都有包含道嗎 | Restarted the local server and checked the API key with a model lookup. Checked the 13 slides against the teacher's 12-slide outline and the minimum requirements, and updated the prompt count on slide 5 to 53. |
| 54 | 要從0開始嗎 | Checked that there are no older local records to move: the Google Sheet and data/ are both empty, so every player starts from Mission 1. |
| 55 | （截圖：簡報第 2 頁 d = 0.29、d = 0.36）這個是甚麼 | Explained the effect sizes from Wouters et al. (2013) on slide 2: what Cohen's d means and how to say it in the talk. |
| 56 | 然後這個跟商務智慧有關係嗎 / 我是說遊戲 | Explained that the game teaches business innovation frameworks (the topic chosen at the start), and that its link to business intelligence is the data part: cloud records, charts and data-driven teaching. Offered a business intelligence mission as an option. |
| 57 | 那ppt可以改的在更好看一點嗎?然後要標楷體 / 然後不要有太抽象的字要白話文 / 人性化一點 | Rebuilt the 13 slides: Chinese in 標楷體 and English in Times New Roman, larger text, game photos on the text-only slides, and plain everyday wording on every slide and in the speaker notes. Updated the presenter script to the new notes (about 9 min 50 s including the demo). The share QR placeholders still work with 分享給同學.bat. |
| 58 | 好，PDF也改成白話 | Rewrote the game guide PDF in plain everyday wording (titles, tables, flowchart and diagram labels, the summaries of the four studies), in the same 標楷體 / Times New Roman fonts as the slides. It is now 11 pages. |
| 59 | 現在ppt也要有英文因為要用英文報告所以講稿也要然後我看講稿有github我不是拿掉了嗎?我用本地端 | Made an English version of the 13 slides with the same design, and an English presenter script with the Chinese meaning under each paragraph and an English Q&A (about 10 minutes with the demo). Removed the GitHub link from the Chinese script and the guide PDF; both now say the game runs locally. share_qr.py now writes the share link and QR code into both decks. |
| 60 | 英文要正確 | Checked the English on every slide, in the speaker notes and in the Q&A for grammar and natural wording, and fixed lines that wrapped badly. |
| 61 | 然後遊戲登出之後為甚麼會繼續應該是要輸樹姓名這樣殘能知道每個人進度在哪八 | The agent name was saved in the browser, so the next person on the same computer continued as the last player. Now the name lasts only while the tab is open, the old saved name is cleared, and a Log out button next to the name box clears it so the next player types their own name. |
| 62 | 那還可以加甚麼?遊戲可以變得有趣 | Suggested features that make the game more fun and still tie to learning (class leaderboard, badges, shuffled questions, power-ups, a final mixed mission), with a recommendation of which to build first. No code changed yet. |
| 63 | 好，排行榜、徽章、題目隨機都做,然後4,5也要加 | Added a class leaderboard (Records page), eight badges, shuffled questions and answer choices (saved with the original question number and letter), power-ups earned by 2 correct answers in a row (Time Freeze: lasers off 3 s; Invisibility Cloak: drones blind 5 s), and Mission 6 Final Heist that mixes questions from all five frameworks. Raised the level limit to 6 in server.js and Code.gs, tested on a separate local server, and updated both decks, both scripts, the PDF and the README. |
| 64 | 好，重拍截圖更新簡報跟PDF | Retook the screenshots on a separate test server with test data (Time Freeze in use, a quiz with the power-up message, the ending with new badges, six-mission charts, the mission map with badges, the class leaderboard) and rebuilt both decks and the PDF with them. |
| 65 | 所以現在遊戲還要更新嗎 | Explained that the local game already runs v18, but the Apps Script copy still needs the new Code.gs (level 6 is checked there, also for saves from the local server) and Index.html, then a new version of the same deployment so the URL stays the same. |
| 66 | apitoken還要換嗎 | Checked (without showing any values): the Claude API key and GAS_TOKEN in .env are filled in. The Apps Script token lives in Script Properties, and setup only creates it when it is missing, so re-pasting Code.gs and deploying a new version keeps the same token. Nothing needs to change. |
| 67 | Code.gs跟Index貼好了也部署了[新網址]這是新的然後token有換了 | Put the new Apps Script URL in .env (the new token was already saved there), restarted the local server, and checked that it reads the Google Sheet with the new URL and token. |
| 68 | 好，送一筆測試 | With approval, sent one Mission 6 test record (player "Test", 3 of 4 correct) through the local server. Apps Script accepted level 6 and the Records list read it back (75%). The user can delete that row from the Sheet later. |
| 69 | 幫我把城市打開我只要電腦一職開者別人就能連到對八 | Started 啟動.bat and 分享給同學.bat in their own windows. The game runs on localhost:3220 and both decks got the new link and QR code, but the Cloudflare quick-tunnel address was not published in public DNS (tried twice, several minutes each), so classmates could not reach it yet. Also found that the computer is set to sleep after 3 minutes, which would cut the link. |
| 70 | 好，改成插電時永不睡眠 | Set Windows sleep on AC power to never (battery stays at 3 minutes) and checked that hibernate on AC is also off. |
| 71 | 分享給同學還是打不開 / 那電腦打得開嗎 / 我是說用別人的電腦也要打得開來啊 | Found that the game server window had closed and restarted it. Tried five Cloudflare quick-tunnel links, over QUIC and HTTP/2: each connected to Cloudflare, but none was published in public DNS, so other computers could not open them. The problem is on the free quick-tunnel side, not in the game. Proposed other ways to share the link. |
| 72 | 現在網址能用了嗎 / 我是說給別人的 | The game server and share link had both stopped. Restarted 啟動.bat and 分享給同學.bat. This time Cloudflare published the new link in public DNS, and the home page and status check both answered through it, so other computers can open it. Both decks got the new link and QR code. |
| 73 | 昨天為甚麼會壞掉 | Explained what the logs showed: the tunnels connected to Cloudflare, but Cloudflare never published their addresses, and the game server window had also closed. The exact cause on Cloudflare's side is not known; free quick tunnels come with no uptime guarantee. |
| 74 | 那我電腦不關可以用對吧 | Confirmed that the link keeps working while the computer stays on and plugged in (sleep on AC power is set to never, battery still sleeps after 3 minutes), both windows stay open and the network stays connected. Listed what would break it. |
| 75 | 網址再幫我開一次，能不能跟[另一個系統]的網址一樣開一個新網址 | The game server and share link had both been closed again. Restarted them; the new link resolved in public DNS and the home page answered through it, and both decks got the new link and QR code. Explained the options for a fixed address that does not change on every restart. |
| 76 | 我是說[…]開頭的那個能不能學之前[…]給他一個專屬網址，不要用[…]的 | Set up a fixed link with its own name for the game, kept apart from the user's other system. Added a `--url` option to `share_qr.py` so that fixed link and its QR code go into both decks. The scripts that open and close the fixed link stay outside this repo. The user logs in once in the browser. |
| 77 | 電腦開著螢幕就連得到嗎 | Explained that the screen turning off or locking does not cut the link; only sleep, shutdown, closing the windows or losing the network does. Checked the settings: the screen turns off after 3 minutes, and the computer never sleeps while plugged in. The current link still answered from outside. |
| 78 | 你先幫我讀讀看[網址]這個 NotebookLM 能不能讀到 | Opened the shared NotebookLM page in a headless browser without signing in and read it: a 10-question quiz on data quality and data analysis, with answers and explanations. The game was not changed. |
| 79 | 選擇題要大改所以把這10題加進選擇題改原本題目變成新的 | Replaced all 20 business-framework questions. The five missions now cover data basics, cleaning, transformation, levels of analytics and statistical thinking: 10 questions adapted from the NotebookLM quiz and 10 new NovaCup scenarios, in both languages. Changed the interface, ending talk and AI prompts to the data theme. |
| 80 | 希望可以也有簡答題 / 繼續做 | Added a short-answer question as the final lock on the exit hatch. Claude marks it by meaning; keywords are the fallback. Played all six missions on a separate test server and checked AI marking with four sample answers. |
| 81 | 然後幫我把網址打開 | Started the game server and a new share link. The link served v19 from outside, and both decks got the new link and QR code. |
| 82 | 然後這個金庫大逃脫要改…考題要改有相關金融的…先以闖關的模式闖完關之後再問題目…每一關都要有劇情…闖關的時候也要有提示…也可以有前情提要 / 繼續做下去 | Turned the game into one continuing bank case in six missions. Each mission now has a recap and briefing, a stage with four clue files, the questions after the escape, and an ending that leads to the next mission. Rewrote all 20 multiple-choice and 5 short-answer questions as finance cases, each with a matching hint. Played all six missions on a separate test server. |
| 83 | 我不要這種的我要的是先闖關再答題然後看能不能作能虛擬實境然後依樣要真人真實背景 | Replaced the side-view cable stage with first-person 3D in six real 360° photo rooms: walk, look around, jump, crouch, avoid lasers and a guard shown with a real photo, find four clue files, escape, then answer. Added VR headset support (WebXR), phone motion look and full screen. A test bot that follows the rules finished all six missions twice; the VR flow was tested with an emulated Quest 3, not a real headset. |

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
| v5 | Turned the quiz into an action stealth game named 懸空密令. The agent hangs from a ceiling cable (W A S D), uses a stun pulse (J / Space), unlocks terminals (E) and escapes through an exit hatch. Added HP, a time limit per mission, lasers, security drones, a floor sensor, warnings and hints, five illustrated rooms, sound effects, touch controls and two failure endings ("Caught by Security" and "Out of Time"). The cloud record format did not change. |
| v6 | AR mode: the live camera view replaces the room background while the game rules stay the same. The camera turns off when the player leaves the mission. |
| v7 | Agent look: five outfits, four hair styles, four hair colours, four skin tones and three accessories, saved in the browser. The agent is redrawn with longer limbs, a smaller head, shading and outfit details. |
| v8 | Renamed the game to 金庫大逃脫 (a plainer, more game-like name). Nothing else changed. |
| v9 | Characters section on the home page with portraits of Agent Nova, Coach Mia and the security drone, drawn with the in-game art. |
| v10 | More detailed faces (eyes with iris, pupil, highlight and eyelid; cheeks). Goggles sit on the forehead in portraits. |
| v11 | Real photos (Pexels) for the five rooms and the three character cards, a parallax camera that follows the agent, mouse and phone tilt, and shadows for the agent and drones. Without the photos the game falls back to the drawn rooms. |
| v12 | Animated title screen and a moving background on the home page mission card (room photos pan, zoom and fade; lasers and a drone move). Reduced motion shows a still frame. |
| v13 | Real-person agents (two cut-out photos to choose from) instead of the drawn agent and outfit options. Top button renamed to 關卡 / Missions. The drawn agent stays only as a fallback if the photos cannot load. |
| v14 | Five real agents to choose from: black suit, climbing harness, protective suit, safety vest and helmet, sportswear. |
| v15 | Smaller EN / 中文 switch at the top-left, vault-dial logo, header controls all the same size, ending talk scene with Coach Mia and the agent. |
| v16 | Original background music that changes with the screen and the danger level, and a ♪ Music on/off button at the top. |
| v17 | The agent name is no longer remembered after the tab closes; a Log out / 登出 button next to the name box lets the next player start with their own name. |
| v18 | Shuffled questions and answer choices, power-ups (Time Freeze, Invisibility Cloak), Mission 6 Final Heist, eight badges and a class leaderboard. `server.js` and `Code.gs` accept level 6. |
| v19 | New data-analytics question set (20 questions) and a short-answer final lock in every mission, marked by AI or by keywords. |
| v20 | Finance story mode: recap, briefing, clue files with hints, questions after the escape, and a story ending. Correct answers no longer change HP or time; clue files do. A failed stage is not scored or saved. |
| v21 | First-person 3D stage in real 360° rooms with a real-person guard, plus VR (WebXR). New files: `assets/`, `src/stage3d.js`. `server.js` serves `/assets/`. |

The git history of this folder (`git log`) records the committed versions.
