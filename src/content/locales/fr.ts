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
    subtitle: 'Faille temporelle',
    help: 'Comment jouer ?',
    languageSwitch: 'Langue',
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
