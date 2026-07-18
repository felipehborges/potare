import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { DrinkEntry } from './types';
import { dayKey, entriesForDay } from './utils';

interface HydrationState {
  /** Todos os registros de água (histórico completo). */
  entries: DrinkEntry[];
  hasHydrated: boolean;

  /** Registra que a pessoa bebeu `amountMl`. */
  addDrink: (amountMl: number) => void;
  /** Remove o último registro de hoje (desfazer). */
  undoLast: () => void;
  /** Zera os registros de hoje. */
  resetToday: () => void;
  setHasHydrated: (value: boolean) => void;
}

let idCounter = 0;
function makeId(timestamp: number): string {
  idCounter += 1;
  return `${timestamp}-${idCounter}`;
}

export const useHydrationStore = create<HydrationState>()(
  persist(
    (set) => ({
      entries: [],
      hasHydrated: false,

      addDrink: (amountMl) =>
        set((state) => {
          if (amountMl <= 0) return state;
          const timestamp = Date.now();
          const entry: DrinkEntry = {
            id: makeId(timestamp),
            amountMl: Math.round(amountMl),
            timestamp,
          };
          return { entries: [...state.entries, entry] };
        }),

      undoLast: () =>
        set((state) => {
          const today = dayKey(Date.now());
          const todays = entriesForDay(state.entries, today);
          if (todays.length === 0) return state;
          const lastId = todays[0].id;
          return { entries: state.entries.filter((e) => e.id !== lastId) };
        }),

      resetToday: () =>
        set((state) => {
          const today = dayKey(Date.now());
          return {
            entries: state.entries.filter((e) => dayKey(e.timestamp) !== today),
          };
        }),

      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: 'potare-hydration',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ hasHydrated: _hasHydrated, ...rest }) => rest,
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

// Nota: os valores derivados de "hoje" (total e registros do dia) NÃO ficam aqui
// como seletores. Eles filtram/ordenam, criando um array novo a cada chamada, o
// que causaria loop infinito com o useSyncExternalStore do Zustand. Em vez disso,
// selecione `entries` (referência estável) e derive com useMemo no componente.
// Ver src/screens/HomeScreen.tsx.
