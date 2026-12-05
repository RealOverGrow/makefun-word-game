# makefun-word-game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/RealOverGrow/makefun-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/RealOverGrow/makefun-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**WordQuest** — the word game you actually want to play. Guess the hidden word in 6 tries, climb campaign levels as words grow from 4 to 6 letters, or race the clock in 90-second Blitz mode. Score, streaks, hints, sounds, and a shareable emoji result grid. 1,992 valid words across the full alphabet (A–Z answers, no obscure words), colour-blind-safe high-contrast mode, and hints that lock the revealed letter into your guess. 100% offline, no ads, no sign-up — just open and play.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/wordquest-out node main.ts
```

Then open `/tmp/wordquest-out/app/index.html` in any browser — desktop Chrome or your phone. No build step, no server, nothing loaded over the network.

Or open `app/index.html` directly from this repo.

## How to play

- Guess the hidden word in **6 tries** or fewer.
- Type with your keyboard or tap the on-screen keys, then press **Enter**.
- 🟩 Green = right letter, right spot. 🟨 Yellow = in the word, wrong spot. ⬛ Grey = not in the word.
- **Campaign:** beat a level to advance — words grow 4 → 5 → 6 letters. Fewer guesses = bigger bonus. Run out of tries and the quest ends.
- **Blitz:** 90 seconds, as many words as you can crack.
- **Hints** reveal a letter and lock it into your guess (−50 pts, 2 per level) — the board always shows exactly the word you'll submit. Your best score is saved on your device.
- **Contrast** in the footer switches to a colour-blind-safe blue/orange palette (saved, like the sound setting).

## Files

- `app/index.html` — the game page
- `app/styles.css` — all styling
- `app/game.js` — game logic + word lists (687 four-letter, 774 five-letter, 531 six-letter words; answers are common words only, A–Z)
- `screenshots/` — real captures of the game running
- `main.ts` — build script: copies `app/` + `screenshots/` to the output dir and writes `dossier.json`

---

<sub>Entered on [make.fun](https://make.fun/?ref=1x0wjt0m&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
