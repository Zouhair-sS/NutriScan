import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, EmptyState, NoticeBanner, PrimaryButton, ScreenContainer } from '../components';
import { useAuth } from '../context/AuthContext';
import { colors, radii, shadows, spacing, typography } from '../theme';
import { useResponsive } from '../utils/responsive';

export function DashboardScreen({ navigation }) {
  const { user, isOffline, needsPreferencesSetup } = useAuth();
  const { isCompact } = useResponsive();
  const firstName = user?.nom ? user.nom.trim().split(' ')[0] : 'vous';

  const shortcuts = [
    {
      title: 'Historique',
      subtitle: 'Hors ligne',
      icon: 'time-outline',
      color: colors.primary,
      bg: colors.primarySoft,
      onPress: () => navigation.navigate('History'),
    },
    {
      title: 'Favoris',
      subtitle: 'Produits sauvés',
      icon: 'heart-outline',
      color: colors.scoreBad,
      bg: colors.scoreBadSoft,
      onPress: () => navigation.navigate('Favorites'),
    },
    {
      title: 'Assistant IA',
      subtitle: 'Gemini Flash-Lite',
      icon: 'sparkles-outline',
      color: colors.ai,
      bg: colors.aiSoft,
      onPress: () => navigation.navigate('Chatbot'),
    },
    {
      title: 'Comparer',
      subtitle: 'Par 100g / 100ml',
      icon: 'git-compare-outline',
      color: colors.info,
      bg: colors.infoSoft,
      onPress: () => navigation.navigate('Comparison'),
    },
  ];

  return (
    <ScreenContainer>
      <View style={styles.topRow}>
        <View style={styles.greetingBlock}>
          <Text style={styles.greeting}>Bonjour, {firstName}</Text>
          <Text style={styles.subtitle}>Prêt à analyser un produit ?</Text>
        </View>
        <Pressable
          onPress={() => navigation.navigate('ProfileSettings')}
          hitSlop={8}
          accessibilityLabel="Profil et paramètres"
          style={styles.avatarButton}
        >
          <Ionicons name="person-outline" size={20} color={colors.primaryDark} />
        </Pressable>
      </View>

      {isOffline ? (
        <NoticeBanner
          tone="warning"
          message="Mode hors ligne : vos scans récents et votre historique local restent accessibles."
        />
      ) : null}

      {needsPreferencesSetup ? (
        <NoticeBanner
          tone="info"
          message="Première connexion : pensez à configurer votre régime, vos allergènes et votre langue dans Profil."
        />
      ) : null}

      <Pressable
        onPress={() => navigation.navigate('Scanner')}
        style={({ pressed }) => [
          styles.scanHero,
          shadows.floating,
          pressed && styles.scanHeroPressed,
        ]}
      >
        <View style={styles.scanIconWrap}>
          <Ionicons name="barcode-outline" size={30} color={colors.primary} />
        </View>
        <View style={styles.scanTextWrap}>
          <Text style={styles.scanTitle}>Scanner un produit</Text>
          <Text style={styles.scanSubtitle}>
            Code-barres ou saisie manuelle — note sur 100 et explication claire.
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={22} color={colors.textInverse} />
      </Pressable>

      <Pressable
        onPress={() => navigation.navigate('Scanner', { mode: 'search' })}
        style={styles.searchBar}
      >
        <Ionicons name="search-outline" size={18} color={colors.textMuted} style={styles.searchIcon} />
        <Text style={styles.searchPlaceholder} numberOfLines={1}>
          Rechercher un produit par nom ou code-barres…
        </Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Accès rapides</Text>
      <View style={styles.grid}>
        {shortcuts.map((item) => (
          <Pressable
            key={item.title}
            onPress={item.onPress}
            style={({ pressed }) => [
              styles.tile,
              shadows.card,
              isCompact && styles.tileCompact,
              pressed && styles.tilePressed,
            ]}
          >
            <View style={[styles.tileIcon, { backgroundColor: item.bg }]}>
              <Ionicons name={item.icon} size={22} color={item.color} />
            </View>
            <Text style={styles.tileTitle} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={styles.tileSubtitle} numberOfLines={1}>
              {item.subtitle}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Scans récents</Text>
      <Card padded={false}>
        <EmptyState
          icon="scan-outline"
          title="Aucun scan récent"
          message="Vos derniers produits analysés apparaîtront ici dès que le module Scanner (FR04) sera connecté."
          actionLabel="Ouvrir le scanner"
          onAction={() => navigation.navigate('Scanner')}
        />
      </Card>

      <View style={styles.devCard}>
        <Text style={styles.devLabel}>Navigation rapide (Phase 1)</Text>
        <PrimaryButton
          title="Aperçu fiche produit"
          icon="document-text-outline"
          variant="secondary"
          onPress={() => navigation.navigate('ProductDetail')}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  greetingBlock: {
    flex: 1,
    paddingEnd: spacing.md,
  },
  greeting: {
    ...typography.title,
    color: colors.text,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },
  avatarButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanHero: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: radii.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  scanHeroPressed: {
    backgroundColor: colors.primaryDark,
  },
  scanIconWrap: {
    width: 52,
    height: 52,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginEnd: spacing.md,
  },
  scanTextWrap: {
    flex: 1,
    paddingEnd: spacing.sm,
  },
  scanTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textInverse,
  },
  scanSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.88)',
    marginTop: 2,
    lineHeight: 17,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.xl,
  },
  searchIcon: {
    marginEnd: spacing.sm,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 14,
    color: colors.textMuted,
  },
  sectionTitle: {
    ...typography.heading,
    color: colors.text,
    marginBottom: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
    rowGap: spacing.md,
  },
  tile: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  tileCompact: {
    padding: spacing.md,
  },
  tilePressed: {
    backgroundColor: colors.surfaceMuted,
  },
  tileIcon: {
    width: 42,
    height: 42,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  tileTitle: {
    ...typography.subheading,
    color: colors.text,
  },
  tileSubtitle: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  devCard: {
    marginTop: spacing.xl,
  },
  devLabel: {
    ...typography.caption,
    color: colors.textMuted,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
});
