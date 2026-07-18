import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemeMode = 'system' | 'light' | 'dark';
export type LanguageMode = 'system' | 'pt' | 'en' | 'fr' | 'es';

export interface SettingsState {
  /** Meta diária em mililitros (ex: 2000) */
  dailyGoalMl: number;
  /** Quanto cada "beber" adiciona em ml (ex: 250) */
  drinkAmountMl: number;
  /** Intervalo entre lembretes, em minutos (ex: 60) */
  reminderIntervalMinutes: number;
  /** Lembretes ligados? */
  remindersEnabled: boolean;
  /** Hora de início da janela de lembretes (0-23) */
  reminderStartHour: number;
  /** Hora de fim da janela de lembretes (0-23) */
  reminderEndHour: number;
  /** Preferência de tema */
  themeMode: ThemeMode;
  /** Idioma escolhido (ou 'system' pra seguir o celular) */
  language: LanguageMode;

  /** True depois que o estado persistido terminou de carregar */
  hasHydrated: boolean;

  setDailyGoalMl: (value: number) => void;
  setDrinkAmountMl: (value: number) => void;
  setReminderIntervalMinutes: (value: number) => void;
  setRemindersEnabled: (value: boolean) => void;
  setReminderWindow: (startHour: number, endHour: number) => void;
  setThemeMode: (mode: ThemeMode) => void;
  setLanguage: (language: LanguageMode) => void;
  setHasHydrated: (value: boolean) => void;
}

export const DEFAULT_SETTINGS = {
  dailyGoalMl: 2000,
  drinkAmountMl: 250,
  reminderIntervalMinutes: 60,
  remindersEnabled: false,
  reminderStartHour: 8,
  reminderEndHour: 22,
  themeMode: 'system' as ThemeMode,
  language: 'system' as LanguageMode,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      hasHydrated: false,

      setDailyGoalMl: (value) => set({ dailyGoalMl: clampPositive(value) }),
      setDrinkAmountMl: (value) => set({ drinkAmountMl: clampPositive(value) }),
      setReminderIntervalMinutes: (value) =>
        set({ reminderIntervalMinutes: Math.max(1, Math.round(value)) }),
      setRemindersEnabled: (value) => set({ remindersEnabled: value }),
      setReminderWindow: (startHour, endHour) =>
        set({
          reminderStartHour: clampHour(startHour),
          reminderEndHour: clampHour(endHour),
        }),
      setThemeMode: (mode) => set({ themeMode: mode }),
      setLanguage: (language) => set({ language }),
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: 'potare-settings',
      storage: createJSONStorage(() => AsyncStorage),
      // Não persistimos hasHydrated — é estado só de runtime.
      partialize: ({ hasHydrated: _hasHydrated, ...rest }) => rest,
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

function clampPositive(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.round(value));
}

function clampHour(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(23, Math.max(0, Math.round(value)));
}
