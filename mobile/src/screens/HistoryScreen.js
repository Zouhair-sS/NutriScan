import React from 'react';
import { Card, EmptyState, ScreenContainer } from '../components';

export function HistoryScreen({ navigation }) {
  return (
    <ScreenContainer>
      <Card padded={false}>
        <EmptyState
          icon="time-outline"
          title="Votre historique est vide"
          message="Chaque produit scanné sera enregistré ici et dans AsyncStorage pour rester consultable hors ligne (FR11 — Phase 2)."
          actionLabel="Scanner mon premier produit"
          onAction={() => navigation.navigate('Scanner')}
        />
      </Card>
    </ScreenContainer>
  );
}
