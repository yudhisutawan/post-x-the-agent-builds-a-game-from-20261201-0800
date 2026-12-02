# Tournament — The agent builds a game from one prompt

Creative decision (mine, this session): the video must show the brief's three
beats in order — THE PROMPT, THE AGENT WORKING, THE FINISHED GAME RUNNING —
because the first two seconds decide whether anyone on X stays. All three
candidates share that structure (3 s prompt typed live, 5 s terminal build,
9 s real gameplay simulation) so the contest is about the game, not the format.
Gameplay is a real simulation loop (physics, collision, score), not a slideshow.

## Candidates (all include the 8 Hermes concepts; these three were rendered)

| # | Concept | Source |
|---|---------|--------|
| A | Neon Flappy Bird, "one prompt, 8 seconds" | Hermes #1 |
| B | "This Is Fine" dog platformer, floor is fire | Hermes #8 |
| C | Office Survival — dodge Meeting / Bug / Slack | Hermes #4 |

## Scores (1–5): hook / arc clarity / readability / shareability / game look

| Candidate | Hook | Arc | Read | Share | Look | Total |
|-----------|------|-----|------|-------|------|-------|
| A Flappy  | 5 | 5 | 5 | 4 | 5 | **24** |
| C Office  | 4 | 4 | 3 | 5 | 3 | 19 |
| B FineDog | 4 | 4 | 2 | 5 | 2 | 17 |

## Pairwise

- **A vs C — A wins.** Flappy's frame is clean: bird, pipes, city, score all
  legible at phone size. Office's falling pills overlap the HUD and the timer
  sits on a desk; the middle of the frame is empty while the player hides at
  the bottom.
- **A vs B — A wins.** FineDog's HUD collides with itself (score over the
  window, "THIS IS FINE." over the subtitle, coffee label clipped) and the
  room is mostly empty brown. The dog is charming but the frame is not.
- **C vs B — C wins.** Office is readable and its dev-humor reply bait is
  real; FineDog's collisions make it look unfinished.

## Winner: A — Neon Flappy Bird (Hermes candidate 1)

Fixes applied after visual frame checks: prompt scene got the agent's reply
inside the chat window; the terminal's last line was shortened so it is not
clipped; pipes start closer so the score ticks within the gameplay window;
bottom bars auto-fit so no caption is cut off. End card is the press-pack
9:16 card, used as-is, with referral code 2fnbbcz4 typed into its field once
the field is at rest. No rebuild needed: the winner is clearly stronger than
both losers on the criteria above.

## Final video

- `video-final.mp4` — 20.0 s, 1080x1920 (9:16), 30 fps, H.264, 894 KB
- 0–3 s prompt, 3–8 s agent terminal, 8–17 s Neon Flappy playing itself,
  17–20 s make.fun referral end card with code 2fnbbcz4
- Play code (live, code 0): `makefun-tulip-rabbit-jungle`
- Post from @KexOne100x with the text in CAPTION.txt before the deadline
  (16:00 WITA, 2 Dec 2026), then put the real post URL in POST.json.
