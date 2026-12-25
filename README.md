# Hands of Time: Clock Puzzle

A browser remake of the **Hands of Time** clock puzzle from the temporal rifts in _Final Fantasy XIII-2_, built with Vue 3, Vite and TypeScript.

**Play:** https://lemillionx.github.io/clock-puzzles/

## Rules

- N numbers (5 to 13) sit around a clock face.
- Pick any number to start. It disappears, and the two hands point that many slots away: the gold hand clockwise, the silver hand counter-clockwise.
- Your next pick must be a number one of the hands points at.
- Used slots stay on the dial and still count when the hands move.
- Clear every number to win. If both hands point at empty slots, you're stuck.

Keyboard: `Tab` + `Enter` to pick, `U` undo, `R` reset, `H` hint, `N` new puzzle, `?` rules.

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

## Project structure (atomic design)

```
src/
├── utils/puzzle.ts           # pure rules: moves, generator, solver (unit tested)
├── utils/shapes.ts, backdrop.ts, handShape.ts  # SVG geometry: sparkles, crystals, hands, backdrop
├── utils/threeBody.ts         # periodic three-body orbits behind the clock
├── composables/useClockGame.ts   # reactive game state
├── composables/useI18n.ts       # current language, shared app-wide
├── content/locales/             # one file of UI strings per language
├── styles/                   # design tokens + base styles
└── components/
    ├── atoms/        BaseButton, IconButton, HudPill, KeyCap, GameIcon, SparkleStar, OrnateFrame,
    |                 RiftBackdrop, OrbitCanvas, ClockDefs, ClockNode, ClockGem, ClockHand, DialFace, StableText
    ├── molecules/    LocationTitle, SizeStepper, LanguageSwitch, ActionDock, KeyLegend, PromptBanner, RulesDialog
    ├── organisms/    HudTopBar, ClockBoard, HudBottomBar
    ├── templates/    GameLayout
    └── pages/        GamePage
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

If you rename the repository, update `base` in [vite.config.ts](vite.config.ts) to match.

---

Fan project. Not affiliated with Square Enix.
