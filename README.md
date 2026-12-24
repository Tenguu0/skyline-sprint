# Skyline Sprint — Esports Booth Minigame

![Cover](assets/cover.jpg)

A 120-second aim & reaction booth minigame built for the **Cloud9 × JetBrains Hackathon** (Event Mini Game category). One button, no tutorial, sessions under 3 minutes, designed to run on a booth screen or any phone in landscape.

**Play:** https://tenguu0.github.io/skyline-sprint/

## How it plays
- **Phase 1 — Flick the Rings (0–30s):** tap/click neon rings before they expire. Center hits are PERFECT (200 pts).
- **Phase 2 — Hold the Lane (30–60s):** keep your finger/cursor held inside the moving lane ring to rack up points.
- **Phase 3 — Combo Rush (60–120s):** smaller, faster, moving rings — golden rings are worth 500.
- Combo multiplies every score. End screen shows accuracy, best combo, perfects and average reaction time, then saves your name to the local booth leaderboard (top 10, localStorage).
- **Attract mode:** after 14s idle in the lobby the game demos itself with a bot cursor — built for unattended booth screens. Touch anywhere to play.

## Controls
Mouse or touch, one button. `Space`/`Enter` to start, `F` for fullscreen. Portrait phones get a rotate prompt; landscape is fullscreen with no black bars.

## Tech
- Single-file HTML5 Canvas game (`index.html`), zero dependencies, zero build step — loads instantly on booth hardware.
- Procedural WebAudio SFX + synth music loop (no audio files).
- AI-generated key art cover + icon (`assets/`), QC screenshots in `screenshots/`.
- JetBrains workflow: project structured for WebStorm (`.idea/`) with Junie guidelines (`.junie/guidelines.md`); see `AI_SHOWCASE.md`.

## Run locally
Open `index.html` in any modern browser, or serve the folder: `npx serve .`

## License
MIT — see `LICENSE`.
