import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../theme/ThemeProvider';

interface StepperProps {
  label: string;
  value: number;
  /** Quanto somar/subtrair a cada toque */
  step: number;
  min?: number;
  max?: number;
  /** Sufixo exibido ao lado do número (ex: "ml", "min") */
  suffix?: string;
  onChange: (value: number) => void;
}

/** Campo numérico com botões - e + (evita teclado, bom pra números redondos). */
export function Stepper({
  label,
  value,
  step,
  min = 0,
  max = Number.MAX_SAFE_INTEGER,
  suffix,
  onChange,
}: StepperProps) {
  const theme = useTheme();

  const update = (next: number) => {
    onChange(Math.min(max, Math.max(min, next)));
  };

  return (
    <View style={styles.row}>
      <Text style={[styles.label, { color: theme.colors.text }]}>{label}</Text>
      <View style={styles.controls}>
        <RoundButton symbol="−" onPress={() => update(value - step)} />
        <Text style={[styles.value, { color: theme.colors.text }]}>
          {value}
          {suffix ? ` ${suffix}` : ''}
        </Text>
        <RoundButton symbol="+" onPress={() => update(value + step)} />
      </View>
    </View>
  );
}

function RoundButton({ symbol, onPress }: { symbol: string; onPress: () => void }) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.roundButton,
        {
          backgroundColor: theme.colors.surfaceMuted,
          borderColor: theme.colors.border,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <Text style={[styles.roundSymbol, { color: theme.colors.primary }]}>
        {symbol}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    flexShrink: 1,
    paddingRight: 12,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
    minWidth: 84,
    textAlign: 'center',
  },
  roundButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundSymbol: {
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 24,
  },
});
