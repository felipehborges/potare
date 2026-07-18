/**
 * Português (Brasil) — idioma de referência.
 * A forma (chaves) deste objeto define o contrato que os outros idiomas seguem.
 */
const pt = {
  common: {
    appName: 'Potare',
    ml: 'ml',
    save: 'Salvar',
    cancel: 'Cancelar',
  },
  home: {
    subtitle: 'Beba água, um gole de cada vez.',
    of: 'de',
    goalReached: 'Meta batida! 🎉',
    remaining: 'Faltam {{amount}} ml',
    drink: 'Bebi {{amount}} ml',
    undo: 'Desfazer último',
    resetToday: 'Zerar hoje',
    todayLabel: 'Hoje',
    noEntriesYet: 'Nenhum gole ainda hoje. Bora começar!',
    settings: 'Configurações',
  },
  settings: {
    title: 'Configurações',
    hydration: 'Hidratação',
    dailyGoal: 'Meta diária (ml)',
    drinkAmount: 'Quantidade por gole (ml)',
    reminders: 'Lembretes',
    remindersEnabled: 'Lembretes ligados',
    interval: 'Lembrar a cada (min)',
    window: 'Janela de lembretes',
    from: 'Das',
    to: 'às',
    appearance: 'Aparência',
    theme: 'Tema',
    themeSystem: 'Sistema',
    themeLight: 'Claro',
    themeDark: 'Escuro',
    language: 'Idioma',
    languageSystem: 'Sistema',
    permissionDenied: 'Permissão negada',
    permissionDeniedBody:
      'Ative as notificações do Potare nas configurações do celular para receber lembretes.',
  },
  notification: {
    title: 'Hora de beber água 💧',
    body: 'Dá um gole e registre no Potare pra bater a meta de hoje.',
  },
  languages: {
    pt: 'Português',
    en: 'Inglês',
    fr: 'Francês',
    es: 'Espanhol',
  },
};

export default pt;
