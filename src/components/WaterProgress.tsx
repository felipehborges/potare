import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../theme/ThemeProvider';

interface WaterProgressProps {
  /** Progresso de 0 a 1 */
  progress: number;
  /** Texto grande central (ex: "1250") */
  value: string;
  /** Texto pequeno abaixo (ex: "de 2000 ml") */
  caption: string;
}

const SIZE = 220;

/**
 * "Copo d'água" que enche de baixo pra cima conforme o progresso.
 * Feito só com Views (sem SVG) pra não adicionar dependências.
 */
export function WaterProgress({ progress, value, caption }: WaterProgressProps) {
  const theme = useTheme();
  const clamped = Math.max(0, Math.min(1, progress));
  const fillHeight = Math.round(SIZE * clamped);

  return (
    <View
      style={[
        styles.glass,
        {
          borderColor: theme.colors.primary,
          backgroundColor: theme.colors.surfaceMuted,
          borderRadius: theme.radius.lg,
        },
      ]}
    >
      <View
        style={[
          styles.fill,
          {
            height: fillHeight,
            backgroundColor: theme.colors.primary,
            opacity: theme.isDark ? 0.55 : 0.85,
          },
        ]}
      />
      <View style={styles.center}>
        <Text style={[styles.value, { color: theme.colors.text }]}>{value}</Text>
        <Text style={[styles.caption, { color: theme.colors.textMuted }]}>
          {caption}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  glass: {
    width: SIZE,
    height: SIZE,
    borderWidth: 3,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fill: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  center: {
    alignItems: 'center',
  },
  value: {
    fontSize: 44,
    fontWeight: '800',
  },
  caption: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 4,
  },
});
