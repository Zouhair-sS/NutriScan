import React from 'react';
import { FeaturePlaceholder, ScreenContainer } from '../components';

export function ComparisonScreen({ navigation }) {
  return (
    <ScreenContainer>
      <FeaturePlaceholder
        icon="git-compare-outline"
        code="FR10"
        priority="Secondaire"
        phase="Phase 4 — Ismail"
        title="Comparaison de produits"
        description="Comparez deux produits ou plus côte à côte sur la même base de référence (100 g ou 100 ml)."
        plannedItems={[
          'Sélection depuis l’historique, les favoris ou une recherche',
          'Note, calories, sucres, graisses saturées, sel, fibres, protéines',
          'Additifs et allergènes côte à côte + alerte si unités différentes (100g vs 100ml)',
        ]}
        actions={[
          {
            title: 'Voir mes favoris (FR12)',
            icon: 'heart-outline',
            onPress: () => navigation.navigate('Favorites'),
          },
          {
            title: 'Scanner un produit à comparer',
            icon: 'barcode-outline',
            variant: 'primary',
            onPress: () => navigation.navigate('Scanner'),
          },
        ]}
      />
    </ScreenContainer>
  );
}
