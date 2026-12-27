import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, spacing, typography } from '../theme';
import { Badge } from './Badge';
import { Card } from './Card';
import { PrimaryButton } from './PrimaryButton';

/**
 * Cohesive skeleton block for screens scheduled for Phases 2–4 so the full
 * 15-screen navigation graph is testable right away without empty dead ends.
 */
export function FeaturePlaceholder({
  icon,
  code,
  priority = 'Essentielle',
  phase,
  title,
  description,
  plannedItems = [],
  actions = [],
  accentColor = colors.primary,
  accentSoft = colors.primarySoft,
}) {
  const priorityTone = priority === 'Essentielle' ? 'primary' : 'neutral';

  return (
    <View style={styles.wrapper}>
      <Card style={styles.heroCard}>
        <View style={[styles.iconBox, { backgroundColor: accentSoft }]}>
          <Ionicons name={icon} size={28} color={accentColor} />
        </View>
        <View style={styles.badges}>
          {code ? <Badge label={code} tone="primary" /> : null}
          <Badge label={priority} tone={priorityTone} style={styles.badgeGap} />
          {phase ? <Badge label={phase} tone="neutral" style={styles.badgeGap} /> : null}
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </Card>

      {plannedItems.length > 0 ? (
        <Card style={styles.listCard}>
          <Text style={styles.sectionTitle}>Prévu dans cet écran</Text>
          {plannedItems.map((item, idx) => (
            <View key={item} style={[styles.itemRow, idx === plannedItems.length - 1 && styles.lastRow]}>
              <Ionicons name="checkmark-circle-outline" size={18} color={accentColor} style={styles.itemIcon} />
              <Text style={styles.itemText}>{item}</Text>
            </View>
          ))}
        </Card>
      ) : null}

      {actions.length > 0 ? (
        <View style={styles.actions}>
          {actions.map((action) => (
            <PrimaryButton
              key={action.title}
              title={action.title}
              icon={action.icon}
              variant={action.variant || 'secondary'}
              onPress={action.onPress}
              style={styles.actionButton}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.lg,
  },
  heroCard: {
    alignItems: 'flex-start',
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.md,
  },
  badgeGap: {
    marginStart: spacing.sm,
  },
  title: {
    ...typography.title,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
  },
  listCard: {
    paddingVertical: spacing.lg,
  },
  sectionTitle: {
    ...typography.subheading,
    color: colors.text,
    marginBottom: spacing.md,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm + 2,
  },
  lastRow: {
    marginBottom: 0,
  },
  itemIcon: {
    marginTop: 2,
    marginEnd: spacing.sm,
  },
  itemText: {
    flex: 1,
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  actions: {
    gap: spacing.sm + 2,
  },
  actionButton: {
    width: '100%',
  },
});
