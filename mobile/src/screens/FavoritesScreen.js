import React from 'react';
import { Card, EmptyState, ScreenContainer } from '../components';

export function FavoritesScreen({ navigation }) {
  return (
    <ScreenContainer>
      <Card padded={false}>
        <EmptyState
          icon="heart-outline"
          title="Aucun produit favori"
          message="Ajoutez vos produits préférés depuis leur fiche pour les retrouver et les comparer facilement (FR12 — Phase 3)."
          actionLabel="Explorer avec le scanner"
          onAction={() => navigation.navigate('Scanner')}
        />
      </Card>
    </ScreenContainer>
  );
}
