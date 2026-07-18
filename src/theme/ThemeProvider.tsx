import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';

import { useSettingsStore } from '../features/settings/settingsStore';
import { buildTheme, type Theme } from './tokens';

const ThemeContext = createContext<Theme>(buildTheme(false));

/**
 * Fornece o tema para toda a árvore. Resolve a preferência do usuário
 * ('system' | 'light' | 'dark') contra o esquema de cores do sistema.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const themeMode = useSettingsStore((s) => s.themeMode);

  const isDark = useMemo(() => {
    if (themeMode === 'system') return systemScheme === 'dark';
    return themeMode === 'dark';
  }, [themeMode, systemScheme]);

  const theme = useMemo(() => buildTheme(isDark), [isDark]);

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

/** Hook para acessar o tema atual dentro de qualquer componente. */
export function useTheme(): Theme {
  return useContext(ThemeContext);
}
