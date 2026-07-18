/**
 * Design tokens do Potare.
 *
 * Toda cor, espaçamento e raio usados na UI vêm daqui. Isso mantém o app
 * consistente e facilita mudar a identidade visual em um único lugar.
 */

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 16,
  lg: 24,
  pill: 999,
} as const;

export const fontSize = {
  sm: 14,
  md: 16,
  lg: 20,
  xl: 28,
  xxl: 44,
} as const;

/**
 * Paleta compartilhada (independente de tema).
 * O azul é a cor de marca do Potare — água.
 */
const palette = {
  blue500: '#2E90FA',
  blue600: '#1570EF',
  blue400: '#53B1FD',
  white: '#FFFFFF',
  black: '#0B0F14',
} as const;

export interface ThemeColors {
  /** Fundo principal da tela */
  background: string;
  /** Fundo de cartões/superfícies elevadas */
  surface: string;
  /** Fundo sutil (barras de progresso, campos) */
  surfaceMuted: string;
  /** Texto principal */
  text: string;
  /** Texto secundário / legendas */
  textMuted: string;
  /** Cor de marca (água) */
  primary: string;
  /** Cor sobre a primária (texto de botão) */
  onPrimary: string;
  /** Bordas e divisórias */
  border: string;
  /** Sucesso / meta batida */
  success: string;
  /** Alerta / destrutivo */
  danger: string;
}

export const lightColors: ThemeColors = {
  background: '#F5F9FF',
  surface: palette.white,
  surfaceMuted: '#E7F0FB',
  text: '#0B1F33',
  textMuted: '#5A6B7B',
  primary: palette.blue600,
  onPrimary: palette.white,
  border: '#DCE6F2',
  success: '#12B76A',
  danger: '#F04438',
};

export const darkColors: ThemeColors = {
  background: '#0B1220',
  surface: '#141E30',
  surfaceMuted: '#1E2B41',
  text: '#EAF2FF',
  textMuted: '#8FA3BC',
  primary: palette.blue400,
  onPrimary: palette.black,
  border: '#26344B',
  success: '#32D583',
  danger: '#F97066',
};

export interface Theme {
  colors: ThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  fontSize: typeof fontSize;
  isDark: boolean;
}

export function buildTheme(isDark: boolean): Theme {
  return {
    colors: isDark ? darkColors : lightColors,
    spacing,
    radius,
    fontSize,
    isDark,
  };
}
