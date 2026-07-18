import type pt from './pt';

const en: typeof pt = {
  common: {
    appName: 'Potare',
    ml: 'ml',
    save: 'Save',
    cancel: 'Cancel',
  },
  home: {
    subtitle: 'Drink water, one sip at a time.',
    of: 'of',
    goalReached: 'Goal reached! 🎉',
    remaining: '{{amount}} ml to go',
    drink: 'Drank {{amount}} ml',
    undo: 'Undo last',
    resetToday: 'Reset today',
    todayLabel: 'Today',
    noEntriesYet: 'No sips yet today. Let’s start!',
    settings: 'Settings',
  },
  settings: {
    title: 'Settings',
    hydration: 'Hydration',
    dailyGoal: 'Daily goal (ml)',
    drinkAmount: 'Amount per sip (ml)',
    reminders: 'Reminders',
    remindersEnabled: 'Reminders on',
    interval: 'Remind every (min)',
    window: 'Reminder window',
    from: 'From',
    to: 'to',
    appearance: 'Appearance',
    theme: 'Theme',
    themeSystem: 'System',
    themeLight: 'Light',
    themeDark: 'Dark',
    language: 'Language',
    languageSystem: 'System',
    permissionDenied: 'Permission denied',
    permissionDeniedBody:
      'Enable Potare notifications in your phone settings to receive reminders.',
  },
  notification: {
    title: 'Time to drink water 💧',
    body: 'Take a sip and log it in Potare to hit today’s goal.',
  },
  languages: {
    pt: 'Portuguese',
    en: 'English',
    fr: 'French',
    es: 'Spanish',
  },
};

export default en;
