import React from 'react';
import { FeaturePlaceholder, ScreenContainer } from '../components';
import { colors } from '../theme';

export function AiAnalysisScreen({ navigation }) {
  return (
    <ScreenContainer>
      <FeaturePlaceholder
        icon="sparkles-outline"
        code="FR07"
        priority="Essentielle"
        phase="Phase 3 — Zouhair"
        title="Analyse par l’IA"
        description="Explication structurée et fidèle aux données du produit, générée côté serveur via Gemini (gemini-3.5-flash-lite)."
        accentColor={colors.ai}
        accentSoft={colors.aiSoft}
        plannedItems={[
          'Évaluation générale, points positifs et points d’attention',
          'Explication simple des ingrédients et additifs techniques',
          'Compatibilité personnalisée avec votre régime et vos allergènes',
          'Cache MySQL pour éviter les appels répétés ; jamais d’invention ni d’avis médical',
        ]}
        actions={[
          {
            title: 'Ouvrir le chatbot avec ce produit (FR08)',
            icon: 'chatbubble-ellipses-outline',
            variant: 'ai',
            onPress: () => navigation.navigate('Chatbot'),
          },
          {
            title: 'Retour à l’analyse nutritionnelle',
            icon: 'speedometer-outline',
            onPress: () => navigation.navigate('NutritionalAnalysis'),
          },
        ]}
      />
    </ScreenContainer>
  );
}
