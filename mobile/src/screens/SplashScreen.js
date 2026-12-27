import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../theme';

export function SplashScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.logoMark}>
        <Ionicons name="scan-outline" size={38} color={colors.primary} />
      </View>
      <Text style={styles.title}>
        Nutri<Text style={styles.accent}>Scan</Text>
      </Text>
      <Text style={styles.subtitle}>Vérification de votre session…</Text>
      <ActivityIndicator size="small" color={colors.textInverse} style={styles.spinner} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
  },
  logoMark: {
    width: 78,
    height: 78,
    borderRadius: 24,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.hero,
    fontSize: 38,
    lineHeight: 44,
    color: colors.textInverse,
  },
  accent: {
    color: '#A7F3D0',
  },
  subtitle: {
    ...typography.bodySmall,
    color: 'rgba(255,255,255,0.85)',
    marginTop: spacing.sm,
  },
  spinner: {
    marginTop: spacing.xxl,
  },
});
