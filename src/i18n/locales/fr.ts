import type pt from './pt';

const fr: typeof pt = {
  common: {
    appName: 'Potare',
    ml: 'ml',
    save: 'Enregistrer',
    cancel: 'Annuler',
  },
  home: {
    subtitle: 'Buvez de l’eau, une gorgée à la fois.',
    of: 'sur',
    goalReached: 'Objectif atteint ! 🎉',
    remaining: 'Encore {{amount}} ml',
    drink: 'Bu {{amount}} ml',
    undo: 'Annuler le dernier',
    resetToday: 'Réinitialiser aujourd’hui',
    todayLabel: 'Aujourd’hui',
    noEntriesYet: 'Aucune gorgée aujourd’hui. C’est parti !',
    settings: 'Réglages',
  },
  settings: {
    title: 'Réglages',
    hydration: 'Hydratation',
    dailyGoal: 'Objectif quotidien (ml)',
    drinkAmount: 'Quantité par gorgée (ml)',
    reminders: 'Rappels',
    remindersEnabled: 'Rappels activés',
    interval: 'Rappeler toutes les (min)',
    window: 'Plage de rappels',
    from: 'De',
    to: 'à',
    appearance: 'Apparence',
    theme: 'Thème',
    themeSystem: 'Système',
    themeLight: 'Clair',
    themeDark: 'Sombre',
    language: 'Langue',
    languageSystem: 'Système',
    permissionDenied: 'Permission refusée',
    permissionDeniedBody:
      'Activez les notifications de Potare dans les réglages du téléphone pour recevoir des rappels.',
  },
  notification: {
    title: 'C’est l’heure de boire de l’eau 💧',
    body: 'Prenez une gorgée et notez-la dans Potare pour atteindre l’objectif du jour.',
  },
  languages: {
    pt: 'Portugais',
    en: 'Anglais',
    fr: 'Français',
    es: 'Espagnol',
  },
};

export default fr;
