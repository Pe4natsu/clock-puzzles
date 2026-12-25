# Hands of Time: Clock Puzzle

A browser remake of the **Hands of Time** clock puzzle from the temporal rifts in _Final Fantasy XIII-2_, built with Vue 3, Vite and TypeScript.

**Play:** https://pe4natsu.github.io/clock-puzzles/ - **Source:** https://github.com/Pe4natsu/clock-puzzles

## Rules

- N numbers (5 to 13) sit around a clock face.
- Pick any number to start. It disappears, and the two hands point that many slots away: the gold hand clockwise, the silver hand counter-clockwise.
- Your next pick must be a number one of the hands points at.
- Used slots stay on the dial and still count when the hands move.
- Clear every number to win. If both hands point at empty slots, you're stuck.

Keyboard: `Tab` + `Enter` to pick, `?` rules; each mode lists its other keys at the bottom of the screen.

## Game modes

The home page offers four modes and a tutorial. Each one has its own URL, and progress is saved in the browser, so a session resumes after a reload or a later visit.

| Mode            | URL                      | Rules                                                                                                                                                                                                                                                                                                                                                          |
| --------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Daily Challenge | `#/daily/YYYY-MM-DD`     | Five puzzles, 5 to 9 crystals, built from the date: the same for everyone on a given day (local calendar day). No hint, no undo; Reset restarts the same puzzle as often as needed. Sealing the fifth puzzle plays the finale: a big banner, the screen shatters, then a fade to white back to the menu.                                                       |
| Streak          | `#/streak/<seed>`        | One puzzle per size from 5 to 13 crystals, each with a countdown (10 s per crystal). No hint, no undo; Reset deals a new puzzle of the same size while the clock keeps running. The run ends when time is up. The best run (largest size, then fastest total time) is kept and shown on the menu. The timer pauses when the tab is hidden or the page is left. |
| Casual          | `#/casual/<size>/<seed>` | Any size, with hints, undo and reset. A puzzle URL can be shared to play the same clock.                                                                                                                                                                                                                                                                       |
| Endless         | `#/endless`              | Levels of seven puzzles with a random number of crystals, smallest first. The average size eases from 5 toward 13 crystals over the levels, and early puzzles have more solutions, so it starts easy and never ends. Undo and reset; every 5 puzzles sealed earn a hint to spend later. Progress is saved.                                                     |

`#/daily`, `#/streak` and `#/casual` open the saved session, or start a new one.

`#/tutorial` (the fourth card on the home page) teaches the rules on a small guided clock: only the glowing crystal can be picked, explanation steps count the settings each hand travels (empty ones included), then the player finishes alone. The steps are defined in `src/utils/tutorial.ts`.

## How puzzles are generated

Every puzzle can be solved. The generator shuffles the slots into a solve order, then labels each slot with the shortest distance to the next slot in that order, so the values always fall in `1..floor(N/2)`. It builds several candidates and keeps the one with the fewest solutions, so puzzles are less open-ended. Hints come from a depth-first solver that works from your current position.

## Development

```bash
npm install
npm run dev        # local dev server
npm run lint       # ESLint (vue, a11y, import order, no-cycle)
npm run format     # Prettier
npm test           # unit + component tests (Vitest, Testing Library)
npm run build      # type-check and production build into dist/
npm run preview    # serve the production build
```

While `npm run dev` runs, `#/dev/daily-complete` replays the end of a daily challenge (four puzzles sealed, one move left) and its finale. A panel sets every timing and the shard count; Copy puts the settings on the clipboard, ready to paste over `FINALE_DEFAULTS` in `src/utils/finale.ts`. The dev pages live in `src/dev/` and are not in production builds.

## Project structure (atomic design)

```
src/
â”œâ”€â”€ utils/puzzle.ts           # pure rules: moves, generator, solver (unit tested)
â”œâ”€â”€ utils/shapes.ts, backdrop.ts, handShape.ts  # SVG geometry: sparkles, crystals, hands, backdrop
â”œâ”€â”€ utils/threeBody.ts         # periodic three-body orbits behind the clock
â”œâ”€â”€ utils/modes.ts             # mode rules and seeded puzzles (daily, streak, casual)
â”œâ”€â”€ utils/progress.ts, storage.ts  # saved sessions, validated on load
â”œâ”€â”€ utils/shatter.ts, finale.ts  # daily finale: glass shards and timings
â”œâ”€â”€ utils/tutorial.ts          # tutorial puzzle and step script
â”œâ”€â”€ dev/                       # dev-server-only pages (finale preview)
â”œâ”€â”€ router/index.ts            # hash routes, one per mode
â”œâ”€â”€ composables/useClockGame.ts   # reactive game state for one puzzle
â”œâ”€â”€ composables/useCountdown.ts   # streak timer, paused while hidden
â”œâ”€â”€ composables/useI18n.ts       # current language, shared app-wide
â”œâ”€â”€ content/locales/             # one file of UI strings per language
â”œâ”€â”€ styles/                   # design tokens (palette, flat icon tiles) + base styles
â””â”€â”€ components/
    â”œâ”€â”€ atoms/        BaseButton, IconButton, HudPill, KeyCap, GameIcon, SparkleStar, OrnateFrame,
    |                 RiftBackdrop, OrbitCanvas, ClockDefs, ClockNode, ClockGem, ClockHand, DialFace, StableText,
    |                 CountMarks
    â”œâ”€â”€ molecules/    LocationTitle, SizeStepper, LanguageSwitch, ActionDock, KeyLegend, PromptBanner, RulesDialog,
    |                 ModeCard, ProgressPips, CountdownPill
    â”œâ”€â”€ organisms/    HudTopBar, ClockBoard, HudBottomBar, RiftFinale
    â”œâ”€â”€ templates/    GameLayout, GameScreen (shared screen of every mode)
    â””â”€â”€ pages/        HomePage, CasualPage, DailyPage, StreakPage, EndlessPage, TutorialPage
```

## Translations

The interface ships in English and French. The first visit uses the browser language (falling
back to English); the language switch in the top bar overrides it and the choice is remembered.
Visible text goes through the `StableText` atom, which reserves room for the longest
translation, so switching language never moves the layout.

- **Edit a string:** change it in `src/content/locales/en.ts` or `fr.ts`. Strings that need
  numbers or grammar (plurals, word order) are small functions, e.g. `board.face`.
- **Add a language:** copy `en.ts` to `<code>.ts` (for example `de.ts`), translate every value,
  then import it and add it to `LOCALES` in `src/content/locales/index.ts`. The new file is typed
  as `Messages`, so `npm run typecheck` fails until no key is missing. The switch picks the new
  language up automatically.

## Deployment

Each push to `main` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which lints, tests, builds and publishes `dist/` to GitHub Pages.

One-time setup: in the repository, go to **Settings > Pages > Build and deployment > Source** and choose **GitHub Actions**.

The site is served at `https://<account>.github.io/<repository>/`, here https://pe4natsu.github.io/clock-puzzles/. If you rename the repository, update `base` in [vite.config.ts](vite.config.ts) to match; renaming the account needs no code change.

---

Fan project. Not affiliated with Square Enix.
