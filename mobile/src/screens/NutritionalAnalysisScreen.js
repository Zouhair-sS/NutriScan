import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card, FeaturePlaceholder, ScreenContainer } from '../components';
import { colors, radii, spacing, typography } from '../theme';

export function NutritionalAnalysisScreen({ navigation }) {
  const bands = [
    { label: 'Bon choix', range: '70 – 100 (provisoire)', color: colors.scoreGood, bg: colors.scoreGoodSoft },
    { label: 'Moyen', range: '40 – 69 (provisoire)', color: colors.scoreMedium, bg: colors.scoreMediumSoft },
    { label: 'À limiter', range: '0 – 39 (provisoire)', color: colors.scoreBad, bg: colors.scoreBadSoft },
  ];

  return (
    <ScreenContainer>
      <FeaturePlaceholder
        icon="speedometer-outline"
        code="FR06"
        priority="Essentielle"
        phase="Phase 2 — Ismail"
        title="Analyse nutritionnelle"
        description="Note déterministe de 0 à 100 calculée côté serveur en C# (CalculateurScore), accompagnée de son explication complète."
        plannedItems={[
          'Points retirés : sucre, sel, graisses saturées, calories, additifs à risque',
          'Points ajoutés : fibres et protéines',
          'Indicateur de fiabilité réduite si des données essentielles manquent',
          'Alertes allergènes et compatibilité avec le régime de l’utilisateur',
        ]}
        actions={[
          {
            title: 'Demander une analyse IA (FR07)',
            icon: 'sparkles-outline',
            variant: 'ai',
            onPress: () => navigation.navigate('AiAnalysis'),
          },
        ]}
      />

      <Card style={styles.legendCard}>
        <Text style={styles.legendTitle}>Code couleur prévu (à finaliser dans docs/)</Text>
        <View style={styles.bandList}>
          {bands.map((band) => (
            <View key={band.label} style={[styles.bandRow, { backgroundColor: band.bg }]}>
              <View style={[styles.dot, { backgroundColor: band.color }]} />
              <Text style={[styles.bandLabel, { color: band.color }]}>{band.label}</Text>
              <Text style={styles.bandRange}>{band.range}</Text>
            </View>
          ))}
        </View>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  legendCard: {
    marginTop: spacing.lg,
  },
  legendTitle: {
    ...typography.subheading,
    color: colors.text,
    marginBottom: spacing.md,
  },
  bandList: {
    gap: spacing.sm,
  },
  bandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderRadius: radii.md,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginEnd: spacing.sm,
  },
  bandLabel: {
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
  },
  bandRange: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
