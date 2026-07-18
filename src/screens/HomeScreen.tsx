import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { WaterProgress } from '../components/WaterProgress';
import { useHydrationStore } from '../features/hydration/hydrationStore';
import {
  dayKey,
  entriesForDay,
  goalProgress,
  totalForDay,
} from '../features/hydration/utils';
import { useSettingsStore } from '../features/settings/settingsStore';
import type { RootStackParamList } from '../navigation';
import { useTheme } from '../theme/ThemeProvider';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t, i18n } = useTranslation();

  // Selecionamos o array CRU (referência estável) e derivamos com useMemo.
  // Derivar dentro do seletor criaria um array novo a cada render → loop infinito.
  const allEntries = useHydrationStore((s) => s.entries);
  const todayKey = dayKey(Date.now());
  const total = useMemo(() => totalForDay(allEntries, todayKey), [allEntries, todayKey]);
  const entries = useMemo(
    () => entriesForDay(allEntries, todayKey),
    [allEntries, todayKey],
  );
  const addDrink = useHydrationStore((s) => s.addDrink);
  const undoLast = useHydrationStore((s) => s.undoLast);
  const resetToday = useHydrationStore((s) => s.resetToday);

  const goal = useSettingsStore((s) => s.dailyGoalMl);
  const drinkAmount = useSettingsStore((s) => s.drinkAmountMl);

  const progress = goalProgress(total, goal);
  const reached = total >= goal && goal > 0;
  const remaining = Math.max(0, goal - total);

  const timeFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(i18n.language, { hour: '2-digit', minute: '2-digit' }),
    [i18n.language],
  );

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + theme.spacing.md, paddingBottom: theme.spacing.xxl },
      ]}
    >
      <View style={styles.header}>
        <View>
          <Text style={[styles.appName, { color: theme.colors.text }]}>
            {t('common.appName')}
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>
            {t('home.subtitle')}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('home.settings')}
          hitSlop={12}
          onPress={() => navigation.navigate('Settings')}
        >
          <Text style={styles.gear}>⚙️</Text>
        </Pressable>
      </View>

      <View style={styles.hero}>
        <WaterProgress
          progress={progress}
          value={`${total}`}
          caption={`${t('home.of')} ${goal} ${t('common.ml')}`}
        />
        <Text
          style={[
            styles.status,
            { color: reached ? theme.colors.success : theme.colors.textMuted },
          ]}
        >
          {reached ? t('home.goalReached') : t('home.remaining', { amount: remaining })}
        </Text>
      </View>

      <Button
        label={t('home.drink', { amount: drinkAmount })}
        onPress={() => addDrink(drinkAmount)}
        style={styles.drinkButton}
      />

      <View style={styles.secondaryRow}>
        <Button
          label={t('home.undo')}
          variant="secondary"
          onPress={undoLast}
          style={styles.flex}
        />
        <View style={{ width: theme.spacing.sm }} />
        <Button
          label={t('home.resetToday')}
          variant="ghost"
          onPress={resetToday}
          style={styles.flex}
        />
      </View>

      <Card style={{ marginTop: theme.spacing.lg }}>
        <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
          {t('home.todayLabel')}
        </Text>
        {entries.length === 0 ? (
          <Text style={[styles.empty, { color: theme.colors.textMuted }]}>
            {t('home.noEntriesYet')}
          </Text>
        ) : (
          entries.map((entry) => (
            <View
              key={entry.id}
              style={[styles.entry, { borderTopColor: theme.colors.border }]}
            >
              <Text style={[styles.entryAmount, { color: theme.colors.text }]}>
                +{entry.amountMl} {t('common.ml')}
              </Text>
              <Text style={[styles.entryTime, { color: theme.colors.textMuted }]}>
                {timeFormatter.format(new Date(entry.timestamp))}
              </Text>
            </View>
          ))
        )}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  gear: {
    fontSize: 26,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 24,
  },
  status: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 16,
  },
  drinkButton: {
    marginBottom: 12,
  },
  secondaryRow: {
    flexDirection: 'row',
  },
  flex: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  empty: {
    fontSize: 14,
    paddingVertical: 8,
  },
  entry: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  entryAmount: {
    fontSize: 16,
    fontWeight: '700',
  },
  entryTime: {
    fontSize: 14,
  },
});
