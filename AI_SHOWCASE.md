# AI-Powered Workflow — Skyline Sprint

## Tools
- **JetBrains WebStorm** project layout (`.idea/`) for the HTML5 codebase.
- **JetBrains Junie** guidelines (`.junie/guidelines.md`) describing the game's architecture, constraints and QC gates for AI-assisted iteration.
- AI image generation for the key-art cover and app icon.
- AI-assisted code generation + automated QC: a Playwright harness (`qc/qc.mjs`) plays the game headlessly — taps targets, tracks the Phase 2 lane ring, warps phases, saves a leaderboard score — and asserts zero console errors.

## Workflow story
1. Brief first: booth constraints (one button, <3 min sessions, attract mode, repeat play) became Junie guidelines before any code.
2. Generated key art set the neon skyline identity; the canvas game matches its palette (cyan/magenta on deep navy).
3. Every build was playtested by the QC harness; findings (HUD contrast, Phase 2 tracking difficulty, combo display) were fixed and re-verified with screenshots.
4. Zero-dependency single file keeps booth deployment trivial: open the GitHub Pages link fullscreen and walk away — attract mode sells the game.
