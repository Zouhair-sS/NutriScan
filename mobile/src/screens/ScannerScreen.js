import React from 'react';
import { FeaturePlaceholder, ScreenContainer } from '../components';

export function ScannerScreen({ navigation }) {
  return (
    <ScreenContainer>
      <FeaturePlaceholder
        icon="barcode-outline"
        code="FR04"
        priority="Essentielle"
        phase="Phase 2 — Ismail"
        title="Scanner de code-barres"
        description="Lecture du code-barres avec la caméra (Expo Camera), saisie manuelle en alternative et recherche par nom."
        plannedItems={[
          'Demande de permission caméra et message clair si refusée',
          'Cadre de scan responsive + lecture EAN-13 / EAN-8 / UPC',
          'Saisie manuelle et recherche par nom en fallback',
          'Appel backend → cache MySQL ou API Open Food Facts (User-Agent)',
        ]}
        actions={[
          {
            title: 'Aperçu fiche produit',
            icon: 'document-text-outline',
            variant: 'primary',
            onPress: () => navigation.navigate('ProductDetail'),
          },
          {
            title: 'Retour à l’accueil',
            icon: 'home-outline',
            onPress: () => navigation.navigate('Dashboard'),
          },
        ]}
      />
    </ScreenContainer>
  );
}
