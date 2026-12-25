/**
 * English strings. This file defines the shape every other language must follow.
 * Functions build sentences that need numbers or grammar rules.
 */
export const en = {
  language: { code: 'EN', name: 'English' },
  meta: {
    title: 'Hands of Time - Clock Puzzle',
    description:
      'Hands of Time: the clock puzzle from Final Fantasy XIII-2, playable in your browser.',
  },
  header: {
    title: 'Hands of Time',
    help: 'How to play?',
    languageSwitch: 'Language',
  },
  menu: {
    home: 'Main menu',
    modes: 'Game modes',
  },
  modes: {
    daily: {
      name: 'Daily Challenge',
      description:
        'Five puzzles, from 5 to 9 crystals. New ones every day, the same for everyone. No hint, no undo.',
    },
    streak: {
      name: 'Streak',
      description:
        'Climb from 5 to 13 crystals against the clock. No hint, no undo: a reset deals a new puzzle.',
    },
    casual: {
      name: 'Casual',
      description: 'Any clock size, at your own pace, with hints and undo.',
    },
  },
  home: {
    tagline: 'Choose your trial',
    daily: (solved: number, total: number) => `${solved}/${total} sealed today`,
    streakBest: (best: number) => (best > 0 ? `Best run: ${best} crystals` : 'No run yet'),
    streakRun: (size: number) => `Run in progress: ${size} crystals`,
    casual: (size: number) => `Last clock: ${size} crystals`,
  },
  daily: {
    progress: 'Daily puzzles',
    pip: (index: number, size: number, isSolved: boolean) =>
      `Puzzle ${index}, ${size} crystals${isSolved ? ', sealed' : ''}`,
    complete: 'All Five Rifts are sealed!',
    stuck: 'Dead end. Reset to try again',
  },
  streak: {
    timer: 'Time left',
    levels: 'Streak progress',
    pip: (size: number, isCleared: boolean) => `${size} crystals${isCleared ? ', cleared' : ''}`,
    stuck: 'Dead end. Reset for a new puzzle',
    timeUp: (size: number) => `Time is up at ${size} crystals!`,
    complete: 'Streak complete!',
  },
  size: {
    group: 'Clock size',
    numbersOnClock: 'numbers on the clock',
    fewer: 'Fewer numbers',
    more: 'More numbers',
  },
  actions: {
    undo: 'Undo',
    reset: 'Reset',
    hint: 'Hint',
    newPuzzle: 'New puzzle',
    next: 'Next',
    newRun: 'New run',
    rules: 'Rules',
    shortcuts: 'Keyboard shortcuts',
  },
  prompt: {
    start: 'Choose a starting number',
    won: 'Rift sealed!',
  },
  credit:
    'Fan-made remake of the Hands of Time puzzle from Final Fantasy XIII-2. Not affiliated with Square Enix.',
  rules: {
    title: 'How to play?',
    pick: 'Select any crystal on the clock to start. It shatters once used.',
    // Read in order: lead, gold, clockwise, silver, counterClockwise.
    hands: {
      lead: 'Its number tells the two hands how far to move: the ',
      gold: 'gold hand',
      clockwise: ' turns that many settings clockwise, the ',
      silver: 'silver hand',
      counterClockwise: ' that many counter-clockwise.',
    },
    next: 'Your next pick must be one of the crystals the hands point at.',
    empty: 'Empty settings still count when the hands move. The clock never shrinks.',
    goal: "Clear every crystal to seal the rift. If both hands point at empty settings, you're stuck.",
    close: 'Got it',
  },
  board: {
    states: {
      available: 'available',
      blocked: 'not reachable now',
      consumed: 'used',
      current: 'current position',
    },
    statuses: {
      ready: 'choose a starting number',
      playing: 'follow the hands',
      won: 'solved',
      lost: 'dead end, undo or reset',
    },
    suggested: 'suggested next move',
    node: (position: number, value: number, state: string) =>
      `Position ${position}, number ${value}, ${state}`,
    face: (count: number, cleared: number, status: string) =>
      `Clock face with ${count} numbers, ${cleared} cleared, ${status}`,
  },
}

export type Messages = typeof en
