import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import {
  cancelAllReminders,
  rescheduleReminders,
} from '../../services/notifications';
import { useSettingsStore } from '../settings/settingsStore';

/**
 * Mantém os lembretes do sistema em sincronia com as configurações.
 * Sempre que a pessoa liga/desliga, muda o intervalo, a janela ou o idioma,
 * reagenda tudo. Deve ser montado uma vez, no topo do app.
 */
export function useReminderScheduler(): void {
  const { t, i18n } = useTranslation();

  const hasHydrated = useSettingsStore((s) => s.hasHydrated);
  const enabled = useSettingsStore((s) => s.remindersEnabled);
  const interval = useSettingsStore((s) => s.reminderIntervalMinutes);
  const startHour = useSettingsStore((s) => s.reminderStartHour);
  const endHour = useSettingsStore((s) => s.reminderEndHour);
  const language = i18n.language;

  useEffect(() => {
    // Só age depois que as configurações salvas terminaram de carregar,
    // pra não reagendar com valores default e sobrescrever a preferência.
    if (!hasHydrated) return;

    if (!enabled) {
      void cancelAllReminders();
      return;
    }

    void rescheduleReminders({
      intervalMinutes: interval,
      startHour,
      endHour,
      copy: {
        title: t('notification.title'),
        body: t('notification.body'),
      },
    });
  }, [hasHydrated, enabled, interval, startHour, endHour, language, t]);
}
