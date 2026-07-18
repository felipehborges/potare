import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RootNavigator } from './src/navigation';
import { useHydrationStore } from './src/features/hydration/hydrationStore';
import { useReminderScheduler } from './src/features/hydration/useReminderScheduler';
import { useSettingsStore } from './src/features/settings/settingsStore';
import { applyLanguage, initI18n } from './src/i18n';
import { ThemeProvider, useTheme } from './src/theme/ThemeProvider';

// Inicializa o i18next uma vez, com o idioma atual (default até carregar o salvo).
initI18n(useSettingsStore.getState().language);

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function AppContent() {
  const theme = useTheme();

  const settingsHydrated = useSettingsStore((s) => s.hasHydrated);
  const hydrationHydrated = useHydrationStore((s) => s.hasHydrated);
  const language = useSettingsStore((s) => s.language);

  // Depois que as configurações salvas carregam, aplica o idioma escolhido.
  useEffect(() => {
    if (settingsHydrated) applyLanguage(language);
  }, [settingsHydrated, language]);

  // Mantém os lembretes do sistema em sincronia com as configurações.
  useReminderScheduler();

  const ready = settingsHydrated && hydrationHydrated;

  if (!ready) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: theme.colors.background,
        }}
      >
        <ActivityIndicator color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style={theme.isDark ? 'light' : 'dark'} />
      <RootNavigator />
    </>
  );
}
