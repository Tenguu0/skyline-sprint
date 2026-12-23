# Junie Guidelines — Skyline Sprint

Booth minigame for Cloud9 x JetBrains (Event Mini Game). Hard constraints:
- Single-file HTML5 Canvas, zero dependencies, zero build step.
- Session = 90s, 3 phases x 30s: Flick / Hold-the-Lane / Combo Rush.
- One-button mouse+touch control; no tutorial; attract mode after 14s lobby idle.
- Fullscreen landscape; portrait shows rotate prompt; DPR capped at 2 for booth/phone perf.
- Procedural WebAudio SFX/music only — no audio assets.
- Palette matches assets/cover.jpg: cyan #22d3ee, magenta #e879f9, deep navy.
- Flow: logo -> loading (real asset progress) -> lobby -> countdown -> play -> end + local leaderboard.
- QC gate before any change ships: run qc/qc.mjs (Playwright), zero console errors, screenshots reviewed.
