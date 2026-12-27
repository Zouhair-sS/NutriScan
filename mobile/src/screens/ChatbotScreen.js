import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card, FeaturePlaceholder, ScreenContainer } from '../components';
import { colors, radii, spacing, typography } from '../theme';

export function ChatbotScreen({ navigation }) {
  const promptIdeas = [
    'Pourquoi ce produit a-t-il cette note ?',
    'Que signifie cet additif ?',
    'Est-il compatible avec mon régime ?',
  ];

  return (
    <ScreenContainer>
      <FeaturePlaceholder
        icon="chatbubble-ellipses-outline"
        code="FR08"
        priority="Essentielle"
        phase="Phase 3 — Zouhair"
        title="Chatbot IA nutrition"
        description="Discutez avec l’assistant Gemini (gemini-3.5-flash-lite) en gardant le produit choisi et vos préférences comme contexte."
        accentColor={colors.ai}
        accentSoft={colors.aiSoft}
        plannedItems={[
          'Sessions et messages sauvegardés dans MySQL (historique & nouvelles discussions)',
          'Injection automatique des données vérifiées du produit + vos allergènes/régimes',
          'Envoi des 10–15 derniers messages pour rester rapide et économique',
          'Zone de saisie protégée par KeyboardAvoidingView',
        ]}
        actions={[
          {
            title: 'Choisir un produit à analyser',
            icon: 'barcode-outline',
            onPress: () => navigation.navigate('Scanner'),
          },
        ]}
      />

      <Card style={styles.chipsCard}>
        <Text style={styles.chipsTitle}>Exemples de suggestions rapides prévues</Text>
        <View style={styles.chipsWrap}>
          {promptIdeas.map((idea) => (
            <View key={idea} style={styles.chip}>
              <Text style={styles.chipText}>{idea}</Text>
            </View>
          ))}
        </View>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  chipsCard: {
    marginTop: spacing.lg,
  },
  chipsTitle: {
    ...typography.subheading,
    color: colors.text,
    marginBottom: spacing.md,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    backgroundColor: colors.aiSoft,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.ai,
  },
});
