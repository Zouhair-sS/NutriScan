import React from 'react';
import { FeaturePlaceholder, ScreenContainer } from '../components';

export function AlternativesScreen({ navigation }) {
  return (
    <ScreenContainer>
      <FeaturePlaceholder
        icon="swap-horizontal-outline"
        code="FR09"
        priority="Secondaire"
        phase="Phase 4 — Zouhair"
        title="Alternatives plus saines"
        description="Produits de la même catégorie obtenant une meilleure note NutriScan, avec différences expliquées clairement."
        plannedItems={[
          'Recherche backend par catégorie (cache MySQL / Open Food Facts)',
          'Tri par score déterministe supérieur au produit actuel',
          'Comparaison rapide des nutriments clés et explication IA optionnelle',
        ]}
        actions={[
          {
            title: 'Comparer les produits (FR10)',
            icon: 'git-compare-outline',
            variant: 'primary',
            onPress: () => navigation.navigate('Comparison'),
          },
        ]}
      />
    </ScreenContainer>
  );
}
