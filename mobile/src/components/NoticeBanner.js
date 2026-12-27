import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, spacing } from '../theme';

const TONES = {
  info: { bg: colors.infoSoft, border: '#BAE6FD', color: colors.info, icon: 'information-circle-outline' },
  warning: { bg: colors.warningSoft, border: '#FDE68A', color: colors.warning, icon: 'alert-circle-outline' },
  error: { bg: colors.dangerSoft, border: '#FECACA', color: colors.danger, icon: 'warning-outline' },
  success: { bg: colors.scoreGoodSoft, border: '#BBF7D0', color: colors.scoreGood, icon: 'checkmark-circle-outline' },
};

export function NoticeBanner({ message, tone = 'info', onDismiss, style }) {
  if (!message) return null;
  const palette = TONES[tone] || TONES.info;

  return (
    <View
      style={[
        styles.banner,
        { backgroundColor: palette.bg, borderColor: palette.border },
        style,
      ]}
    >
      <Ionicons name={palette.icon} size={18} color={palette.color} style={styles.icon} />
      <Text style={[styles.text, { color: palette.color }]}>{message}</Text>
      {onDismiss ? (
        <Pressable onPress={onDismiss} hitSlop={8} accessibilityLabel="Fermer">
          <Ionicons name="close" size={18} color={palette.color} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    marginBottom: spacing.lg,
  },
  icon: {
    marginEnd: spacing.sm,
  },
  text: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
});
