import type pt from './pt';

const es: typeof pt = {
  common: {
    appName: 'Potare',
    ml: 'ml',
    save: 'Guardar',
    cancel: 'Cancelar',
  },
  home: {
    subtitle: 'Bebe agua, un sorbo a la vez.',
    of: 'de',
    goalReached: '¡Meta alcanzada! 🎉',
    remaining: 'Faltan {{amount}} ml',
    drink: 'Bebí {{amount}} ml',
    undo: 'Deshacer último',
    resetToday: 'Reiniciar hoy',
    todayLabel: 'Hoy',
    noEntriesYet: 'Ningún sorbo hoy todavía. ¡A empezar!',
    settings: 'Ajustes',
  },
  settings: {
    title: 'Ajustes',
    hydration: 'Hidratación',
    dailyGoal: 'Meta diaria (ml)',
    drinkAmount: 'Cantidad por sorbo (ml)',
    reminders: 'Recordatorios',
    remindersEnabled: 'Recordatorios activados',
    interval: 'Recordar cada (min)',
    window: 'Franja de recordatorios',
    from: 'De',
    to: 'a',
    appearance: 'Apariencia',
    theme: 'Tema',
    themeSystem: 'Sistema',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    language: 'Idioma',
    languageSystem: 'Sistema',
    permissionDenied: 'Permiso denegado',
    permissionDeniedBody:
      'Activa las notificaciones de Potare en los ajustes del teléfono para recibir recordatorios.',
  },
  notification: {
    title: 'Hora de beber agua 💧',
    body: 'Toma un sorbo y regístralo en Potare para alcanzar la meta de hoy.',
  },
  languages: {
    pt: 'Portugués',
    en: 'Inglés',
    fr: 'Francés',
    es: 'Español',
  },
};

export default es;
