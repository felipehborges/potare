/** Um registro individual de "beber água". */
export interface DrinkEntry {
  /** Identificador único do registro */
  id: string;
  /** Quantidade em mililitros */
  amountMl: number;
  /** Momento em que foi bebido (epoch em ms) */
  timestamp: number;
}
