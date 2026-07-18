import type { DrinkEntry } from './types';

/**
 * Chave do dia no formato AAAA-MM-DD usando o horário LOCAL do aparelho.
 * Usamos isso para agrupar registros por dia sem depender de fuso UTC.
 */
export function dayKey(timestamp: number): string {
  const d = new Date(timestamp);
  const year = d.getFullYear();
  const month = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Soma o total (ml) bebido em um dia específico. */
export function totalForDay(entries: DrinkEntry[], key: string): number {
  return entries.reduce(
    (sum, entry) => (dayKey(entry.timestamp) === key ? sum + entry.amountMl : sum),
    0,
  );
}

/** Registros de um dia específico, do mais recente para o mais antigo. */
export function entriesForDay(entries: DrinkEntry[], key: string): DrinkEntry[] {
  return entries
    .filter((entry) => dayKey(entry.timestamp) === key)
    .sort((a, b) => b.timestamp - a.timestamp);
}

/** Percentual da meta (0 a 1). */
export function goalProgress(totalMl: number, goalMl: number): number {
  if (goalMl <= 0) return 0;
  return Math.min(1, totalMl / goalMl);
}
