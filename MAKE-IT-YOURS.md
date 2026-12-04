Optional. Use this when your game works and you want it to look less like every other
AI-built game (dark purple background, glowing buttons, a rounded card in the middle).

Before you paste: bash your keyboard for about 20 random characters and keep them handy. The
prompt will ask for them. They are what stops the AI from giving everyone the same idea.

Copy everything below the line and paste it into Claude, ChatGPT or Gemini, in the same chat
where you built your game if you can. If it is a new chat, paste your game's code in too.

----------

Help me give my game its own look. I am a beginner, so use plain words and keep replies short.
Do not change how the game plays, its rules, its words or its scoring unless I ask. Work in
four steps and wait for me at the end of each one.

STEP 1. The brief. Read my game, then tell me your best guess at these four things in four
short lines, and ask me to correct anything that is wrong:
- Who plays it (the actual people, and where: a phone at lunch, a kitchen table, a staff meeting).
- What it should feel like, in two or three words.
- The one thing a player does in it.
- What must stay (anything I tell you) and what to avoid.

STEP 2. Three directions. Ask me for my random characters. Then use them, not your own taste,
to choose. Here is how:
- Number this list 0 to 11: (0) board game box, (1) 1970s field guide, (2) cut-paper collage,
  (3) county fair poster, (4) blueprint or technical drawing, (5) comic book panel,
  (6) seed packet or old label, (7) chalkboard, (8) woodblock or linocut print,
  (9) road sign and map, (10) 8-bit pixel art, (11) children's picture book.
- Take my 1st, 8th and 15th characters. For each one, count its place in the alphabet or its
  digit value (anything else counts as 7), and divide by 12. The remainder picks the item.
  If two land on the same item, move the later one up by one. Show me the sum for each.
- Write one short paragraph for each of the three: what the screen looks like, the two or
  three colours, what the buttons and the score look like, and one small detail that makes
  it feel made by a person. No code yet. Label them a, b and c and tell me which you would
  pick for my players and why.
Do not copy the look, characters or name of any real game, film, brand or product.

STEP 3. Build the one I pick, as the whole game in ONE code block, keeping every rule below:
- Everything stays in ONE file that loads nothing from other websites: no outside fonts,
  images, scripts or styles. Draw pictures with shapes in the code (SVG or canvas) and use
  the fonts already on a phone (for example Georgia, Courier New, Impact, Arial Rounded,
  system-ui). The only outside files allowed are Chart.js or Three.js if my game already
  loads one; leave that line exactly as it is.
- It still collects nothing, sends nothing, saves nothing (no localStorage), and has no
  pop-up boxes, no links to other websites and no secrets.
- It works on a phone held upright: nothing narrower than the screen can show, and every
  button at least as big as a fingertip.
- Text is easy to read against its background. If you are unsure, make it darker or lighter.
- Anything that moves stops moving for players who have asked their device for less motion
  (prefers-reduced-motion).
- Avoid these, because they are what everyone else's looks like: a purple-to-blue gradient
  background, glowing neon outlines, see-through "glass" panels, one rounded card centred on
  the page, emoji used as the game's pictures, and confetti for every right answer.

STEP 4. Take one thing away. Look at what you built and name the one decoration that adds
the least. Remove it and give me the final file. Then tell me, in three lines: what to tap
to check it still works, what to look at on my phone, and what you were least sure about.

When you are done, remind me to play it start to finish on my phone before I send it in.
