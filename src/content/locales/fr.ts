import type { Messages } from './en'

// "\u00a0" is a non-breaking space, used before French "!", ":" and "?".
export const fr: Messages = {
  language: { code: 'FR', name: 'Français' },
  meta: {
    title: "Hands of Time - L'énigme de l'horloge",
    description:
      "Hands of Time\u00a0: l'énigme de l'horloge de Final Fantasy XIII-2, jouable dans votre navigateur.",
  },
  header: {
    title: 'Les Aiguilles du temps',
    help: 'Comment jouer ?',
    languageSwitch: 'Langue',
  },
  menu: {
    home: 'Menu principal',
    modes: 'Modes de jeu',
  },
  modes: {
    daily: {
      name: 'Défi du jour',
      description: 'Cinq énigmes quotidiennes. Sans indice ni annulation.',
    },
    streak: {
      name: 'Série',
      description:
        'Jouez contre la montre. Sans indice ni annulation\u00a0: recommencer donne une nouvelle énigme.',
    },
    casual: {
      name: 'Libre',
      description: "Toutes les tailles d'horloge, à votre rythme, avec indices et annulation.",
    },
    endless: {
      name: 'Sans fin',
      description:
        'Sept énigmes par niveau, chaque niveau un peu plus dur. Annulation permise, un indice toutes les 5 énigmes scellées.',
    },
  },
  home: {
    tagline: 'Choisissez votre épreuve',
    daily: (solved, total) => `${solved}/${total} scellées aujourd'hui`,
    streakBest: (size, time) =>
      size > 0
        ? `Meilleure série\u00a0: ${size} cristaux${time ? ` en ${time}` : ''}`
        : "Aucune série pour l'instant",
    streakRun: (size) => `Série en cours\u00a0: ${size} cristaux`,
    casual: (size) => `Dernière horloge\u00a0: ${size} cristaux`,
    endless: (level, solved, total) => `Niveau ${level}\u00a0: ${solved}/${total} scellées`,
  },
  daily: {
    progress: 'Énigmes du jour',
    pip: (index, size, isSolved) =>
      `Énigme ${index}, ${size} cristaux${isSolved ? ', scellée' : ''}`,
    complete: 'Les cinq failles sont scellées\u00a0!',
    stuck: 'Impasse. Recommencez pour réessayer',
  },
  streak: {
    timer: 'Temps restant',
    levels: 'Progression de la série',
    pip: (size, isCleared) => `${size} cristaux${isCleared ? ', réussi' : ''}`,
    stuck: 'Impasse. Recommencez pour une nouvelle énigme',
    timeUp: (size) => `Temps écoulé à ${size} cristaux\u00a0!`,
    complete: (time) => `Série terminée en ${time}\u00a0!`,
    best: (size, time, isNew) =>
      `${isNew ? 'Nouveau record' : 'Meilleure série'}\u00a0: ${size} cristaux${time ? ` en ${time}` : ''}`,
  },
  endless: {
    progress: 'Progression du niveau',
    level: (level) => `Niveau ${level}`,
    pip: (index, size, isSolved) =>
      `Énigme ${index}, ${size} cristaux${isSolved ? ', scellée' : ''}`,
    hints: (count) => `Indice (${count})`,
    won: (isHintGained) => `Faille scellée\u00a0!${isHintGained ? ' +1 indice' : ''}`,
    cleared: (level, isHintGained) =>
      `Niveau ${level} terminé\u00a0!${isHintGained ? ' +1 indice' : ''}`,
    stuck: 'Impasse. Annulez ou recommencez',
  },
  size: {
    group: "Taille de l'horloge",
    numbersOnClock: "nombres sur l'horloge",
    fewer: 'Moins de nombres',
    more: 'Plus de nombres',
  },
  actions: {
    undo: 'Annuler',
    reset: 'Recommencer',
    hint: 'Indice',
    newPuzzle: 'Nouvelle énigme',
    next: 'Suivante',
    newRun: 'Nouvelle série',
    rules: 'Règles',
    shortcuts: 'Raccourcis clavier',
  },
  prompt: {
    start: 'Choisissez un nombre de départ',
    won: 'Faille scellée\u00a0!',
  },
  credit:
    "Remake non officiel de l'énigme Hands of Time de Final Fantasy XIII-2. Sans lien avec Square Enix.",
  rules: {
    title: 'Comment jouer ?',
    pick: "Sélectionnez un cristal sur l'horloge pour commencer. Il disparait une fois utilisé.",
    hands: {
      lead: "Son nombre indique de combien d'emplacements avancent les aiguilles\u00a0: l'",
      gold: 'aiguille dorée',
      clockwise: " tourne dans le sens horaire, l'",
      silver: 'aiguille argentée',
      counterClockwise: ' dans le sens antihoraire.',
    },
    next: "Votre prochain choix doit être l'un des cristaux désignés par les aiguilles.",
    empty:
      "Les emplacements vides comptent toujours quand les aiguilles bougent. L'horloge ne rétrécit jamais.",
    goal: 'Videz tous les cristaux pour sceller la faille. Si les deux aiguilles désignent des emplacements vides, vous êtes bloqué.',
    close: 'Compris',
  },
  tutorial: {
    name: 'Tutoriel',
    description: 'Apprenez les règles sur une petite horloge guidée.',
    progress: 'Étapes du tutoriel',
    pip: (index, isDone) => `Étape ${index}${isDone ? ', terminée' : ''}`,
    continue: 'Continuer',
    steps: {
      start: 'Choisissez le cristal lumineux',
      pick: "Choisissez le cristal lumineux\u00a0: l'autre mène à une impasse",
      pickMeet: 'Choisissez le cristal désigné par les deux aiguilles',
      free: 'À vous\u00a0: choisissez un cristal désigné par une aiguille',
      finish: "Suivez les aiguilles jusqu'au dernier cristal",
    },
    counts: {
      value: (n) =>
        `Vous avez choisi un ${n}\u00a0: les deux aiguilles avancent de ${n} emplacements`,
      gold: (n) => `L'aiguille dorée avance de ${n} emplacements dans le sens horaire`,
      silver: (n) => `L'aiguille argentée avance de ${n} emplacements dans le sens inverse`,
      empty: (n) =>
        `Vous avez choisi un ${n}. La dorée avance de ${n}\u00a0: l'emplacement vide compte`,
      meet: (n) => `L'argentée avance de ${n} dans l'autre sens\u00a0: les deux se rejoignent`,
    },
    done: 'Faille scellée\u00a0! Vous êtes prêt',
    playCasual: 'Jouer en libre',
  },
  board: {
    states: {
      available: 'disponible',
      blocked: 'hors de portée',
      consumed: 'utilisé',
      current: 'position actuelle',
    },
    statuses: {
      ready: 'choisissez un nombre de départ',
      playing: 'suivez les aiguilles',
      won: 'résolu',
      lost: 'impasse, annulez ou recommencez',
    },
    suggested: 'prochain coup suggéré',
    node: (position, value, state) => `Position ${position}, nombre ${value}, ${state}`,
    face: (count, cleared, status) =>
      `Cadran de ${count} nombres, ${cleared} ${cleared > 1 ? 'vidés' : 'vidé'}, ${status}`,
  },
}
