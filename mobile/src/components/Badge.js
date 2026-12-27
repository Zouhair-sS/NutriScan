import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing } from '../theme';

const TONES = {
  primary: { bg: colors.primarySoft, text: colors.primaryDark },
  ai: { bg: colors.aiSoft, text: colors.ai },
  warning: { bg: colors.warningSoft, text: colors.warning },
  danger: { bg: colors.dangerSoft, text: colors.danger },
  neutral: { bg: colors.surfaceMuted, text: colors.textSecondary },
};

export function Badge({ label, tone = 'primary', style }) {
  const palette = TONES[tone] || TONES.primary;
  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }, style]}>
      <Text style={[styles.label, { color: palette.text }]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
  },
});
