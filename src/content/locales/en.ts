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
      description: 'Five puzzles that change every day. No hint, no undo.',
    },
    streak: {
      name: 'Streak',
      description: 'Run against the clock. No hint, no undo: a reset deals a new puzzle.',
    },
    casual: {
      name: 'Casual',
      description: 'Any clock size, at your own pace, with hints and undo.',
    },
    endless: {
      name: 'Endless',
      description:
        'Seven puzzles per level, each level a little harder. Undo allowed; every 5 puzzles sealed earn a hint.',
    },
  },
  home: {
    tagline: 'Choose your trial',
    daily: (solved: number, total: number) => `${solved}/${total} sealed today`,
    streakBest: (size: number, time: string | null) =>
      size > 0 ? `Best run: ${size} crystals${time ? ` in ${time}` : ''}` : 'No run yet',
    streakRun: (size: number) => `Run in progress: ${size} crystals`,
    casual: (size: number) => `Last clock: ${size} crystals`,
    endless: (level: number, solved: number, total: number) =>
      `Level ${level}: ${solved}/${total} sealed`,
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
    complete: (time: string) => `Streak complete in ${time}!`,
    best: (size: number, time: string | null, isNew: boolean) =>
      `${isNew ? 'New best' : 'Best run'}: ${size} crystals${time ? ` in ${time}` : ''}`,
  },
  endless: {
    progress: 'Level progress',
    level: (level: number) => `Level ${level}`,
    pip: (index: number, size: number, isSolved: boolean) =>
      `Puzzle ${index}, ${size} crystals${isSolved ? ', sealed' : ''}`,
    hints: (count: number) => `Hint (${count})`,
    won: (isHintGained: boolean) => `Rift sealed!${isHintGained ? ' +1 hint' : ''}`,
    cleared: (level: number, isHintGained: boolean) =>
      `Level ${level} cleared!${isHintGained ? ' +1 hint' : ''}`,
    stuck: 'Dead end. Undo or reset',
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
  tutorial: {
    name: 'Tutorial',
    description: 'Learn the rules on a small guided clock.',
    progress: 'Tutorial steps',
    pip: (index: number, isDone: boolean) => `Step ${index}${isDone ? ', done' : ''}`,
    continue: 'Continue',
    // Steps where the player picks; the glowing crystal is the one to pick.
    steps: {
      start: 'Pick the glowing crystal',
      pick: 'Pick the glowing crystal: the other one leads to a dead end',
      pickMeet: 'Pick the crystal both hands point at',
      free: 'Your turn: pick a crystal the hands point at',
      finish: 'Follow the hands until every crystal is gone',
    },
    // Explanations, advanced with Continue; n is the number on the crystal just picked.
    counts: {
      value: (n: number) => `You picked a ${n}: both hands move ${n} settings`,
      gold: (n: number) => `The gold hand moves ${n} settings clockwise`,
      silver: (n: number) => `The silver hand moves ${n} settings counter-clockwise`,
      empty: (n: number) => `You picked a ${n}. Gold moves ${n}: the empty setting still counts`,
      meet: (n: number) => `Silver moves ${n} the other way: both hands meet`,
    },
    done: 'Rift sealed! You are ready',
    playCasual: 'Play casual',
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
