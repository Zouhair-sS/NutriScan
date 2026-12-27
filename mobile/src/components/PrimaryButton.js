import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, spacing } from '../theme';

const VARIANTS = {
  primary: {
    bg: colors.primary,
    bgPressed: colors.primaryDark,
    text: colors.textInverse,
    border: colors.primary,
  },
  secondary: {
    bg: colors.surface,
    bgPressed: colors.primarySoft,
    text: colors.primary,
    border: colors.primaryBorder,
  },
  ai: {
    bg: colors.ai,
    bgPressed: '#4838C2',
    text: colors.textInverse,
    border: colors.ai,
  },
  danger: {
    bg: colors.dangerSoft,
    bgPressed: '#FECACA',
    text: colors.danger,
    border: '#FCA5A5',
  },
  ghost: {
    bg: 'transparent',
    bgPressed: colors.surfaceMuted,
    text: colors.textSecondary,
    border: 'transparent',
  },
};

export function PrimaryButton({
  title,
  onPress,
  variant = 'primary',
  icon,
  loading = false,
  disabled = false,
  style,
}) {
  const palette = VARIANTS[variant] || VARIANTS.primary;
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: pressed && !isDisabled ? palette.bgPressed : palette.bg,
          borderColor: palette.border,
          opacity: isDisabled ? 0.6 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={palette.text} />
      ) : (
        <View style={styles.content}>
          {icon ? (
            <Ionicons
              name={icon}
              size={18}
              color={palette.text}
              style={styles.icon}
            />
          ) : null}
          <Text style={[styles.label, { color: palette.text }]} numberOfLines={1}>
            {title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginEnd: spacing.sm,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    flexShrink: 1,
  },
});
