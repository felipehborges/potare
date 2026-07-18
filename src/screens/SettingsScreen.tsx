import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import { Card } from '../components/Card';
import { SegmentedControl } from '../components/SegmentedControl';
import { Stepper } from '../components/Stepper';
import {
  useSettingsStore,
  type LanguageMode,
  type ThemeMode,
} from '../features/settings/settingsStore';
import { applyLanguage } from '../i18n';
import { requestPermissions } from '../services/notifications';
import type { RootStackParamList } from '../navigation';
import { useTheme } from '../theme/ThemeProvider';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

const LANGUAGES: LanguageMode[] = ['system', 'pt', 'en', 'fr', 'es'];

export function SettingsScreen(_props: Props) {
  const theme = useTheme();
  const { t } = useTranslation();

  const s = useSettingsStore();

  const onToggleReminders = async (next: boolean) => {
    if (next) {
      const granted = await requestPermissions();
      if (!granted) {
        Alert.alert(t('settings.permissionDenied'), t('settings.permissionDeniedBody'));
        return;
      }
    }
    s.setRemindersEnabled(next);
  };

  const onChangeLanguage = (language: LanguageMode) => {
    s.setLanguage(language);
    applyLanguage(language);
  };

  const languageLabel = (mode: LanguageMode): string =>
    mode === 'system' ? t('settings.languageSystem') : t(`languages.${mode}`);

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}
    >
      {/* Hidratação */}
      <SectionTitle>{t('settings.hydration')}</SectionTitle>
      <Card>
        <Stepper
          label={t('settings.dailyGoal')}
          value={s.dailyGoalMl}
          step={100}
          min={100}
          max={6000}
          suffix={t('common.ml')}
          onChange={s.setDailyGoalMl}
        />
        <Divider />
        <Stepper
          label={t('settings.drinkAmount')}
          value={s.drinkAmountMl}
          step={50}
          min={50}
          max={1000}
          suffix={t('common.ml')}
          onChange={s.setDrinkAmountMl}
        />
      </Card>

      {/* Lembretes */}
      <SectionTitle>{t('settings.reminders')}</SectionTitle>
      <Card>
        <View style={styles.switchRow}>
          <Text style={[styles.rowLabel, { color: theme.colors.text }]}>
            {t('settings.remindersEnabled')}
          </Text>
          <Switch
            value={s.remindersEnabled}
            onValueChange={onToggleReminders}
            trackColor={{ true: theme.colors.primary, false: theme.colors.border }}
          />
        </View>
        <Divider />
        <Stepper
          label={t('settings.interval')}
          value={s.reminderIntervalMinutes}
          step={15}
          min={15}
          max={240}
          suffix="min"
          onChange={s.setReminderIntervalMinutes}
        />
        <Divider />
        <Text style={[styles.rowLabel, { color: theme.colors.text, marginBottom: 4 }]}>
          {t('settings.window')}
        </Text>
        <Stepper
          label={t('settings.from')}
          value={s.reminderStartHour}
          step={1}
          min={0}
          max={23}
          suffix="h"
          onChange={(v) => s.setReminderWindow(v, s.reminderEndHour)}
        />
        <Stepper
          label={t('settings.to')}
          value={s.reminderEndHour}
          step={1}
          min={0}
          max={23}
          suffix="h"
          onChange={(v) => s.setReminderWindow(s.reminderStartHour, v)}
        />
      </Card>

      {/* Aparência */}
      <SectionTitle>{t('settings.appearance')}</SectionTitle>
      <Card>
        <Text style={[styles.rowLabel, { color: theme.colors.text, marginBottom: 8 }]}>
          {t('settings.theme')}
        </Text>
        <SegmentedControl<ThemeMode>
          value={s.themeMode}
          onChange={s.setThemeMode}
          options={[
            { value: 'system', label: t('settings.themeSystem') },
            { value: 'light', label: t('settings.themeLight') },
            { value: 'dark', label: t('settings.themeDark') },
          ]}
        />
      </Card>

      {/* Idioma */}
      <SectionTitle>{t('settings.language')}</SectionTitle>
      <Card>
        {LANGUAGES.map((mode, index) => {
          const selected = s.language === mode;
          return (
            <Pressable
              key={mode}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onChangeLanguage(mode)}
              style={[
                styles.langRow,
                index > 0 && { borderTopColor: theme.colors.border, borderTopWidth: StyleSheet.hairlineWidth },
              ]}
            >
              <Text style={[styles.rowLabel, { color: theme.colors.text }]}>
                {languageLabel(mode)}
              </Text>
              {selected && (
                <Text style={{ color: theme.colors.primary, fontSize: 18, fontWeight: '800' }}>
                  ✓
                </Text>
              )}
            </Pressable>
          );
        })}
      </Card>
    </ScrollView>
  );

  function SectionTitle({ children }: { children: React.ReactNode }) {
    return (
      <Text
        style={[
          styles.sectionTitle,
          { color: theme.colors.textMuted, marginTop: theme.spacing.lg },
        ]}
      >
        {children}
      </Text>
    );
  }

  function Divider() {
    return (
      <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: theme.colors.border, marginVertical: 8 }} />
    );
  }
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingBottom: 48,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  rowLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
});
