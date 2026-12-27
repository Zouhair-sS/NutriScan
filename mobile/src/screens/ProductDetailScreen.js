import React from 'react';
import { FeaturePlaceholder, ScreenContainer } from '../components';

export function ProductDetailScreen({ navigation }) {
  return (
    <ScreenContainer>
      <FeaturePlaceholder
        icon="document-text-outline"
        code="FR05"
        priority="Essentielle"
        phase="Phase 2 — Ismail"
        title="Fiche produit"
        description="Affichage complet des données vérifiées issues d’Open Food Facts : valeurs pour 100 g/ml, ingrédients, additifs et allergènes."
        plannedItems={[
          'Nom, marque, photo (resizeMode="contain"), catégorie et labels',
          'Mention explicite « donnée indisponible » quand une info manque',
          'Crédit obligatoire Open Food Facts (licence ODbL)',
          'Enregistrement automatique dans l’historique + ajout aux favoris',
        ]}
        actions={[
          {
            title: 'Analyse nutritionnelle (FR06)',
            icon: 'speedometer-outline',
            variant: 'primary',
            onPress: () => navigation.navigate('NutritionalAnalysis'),
          },
          {
            title: 'Analyse par l’IA (FR07)',
            icon: 'sparkles-outline',
            variant: 'ai',
            onPress: () => navigation.navigate('AiAnalysis'),
          },
          {
            title: 'Poser une question au chatbot (FR08)',
            icon: 'chatbubble-ellipses-outline',
            onPress: () => navigation.navigate('Chatbot'),
          },
          {
            title: 'Voir des alternatives (FR09)',
            icon: 'swap-horizontal-outline',
            onPress: () => navigation.navigate('Alternatives'),
          },
          {
            title: 'Comparer ce produit (FR10)',
            icon: 'git-compare-outline',
            onPress: () => navigation.navigate('Comparison'),
          },
        ]}
      />
    </ScreenContainer>
  );
}
