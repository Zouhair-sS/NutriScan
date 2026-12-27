import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Badge,
  Card,
  FormInput,
  NoticeBanner,
  PrimaryButton,
  ScreenContainer,
} from '../components';
import { useAuth } from '../context/AuthContext';
import { storage } from '../storage/storage';
import { colors, radii, spacing, typography } from '../theme';

export function ProfileSettingsScreen({ navigation }) {
  const {
    user,
    needsPreferencesSetup,
    updateProfile,
    signOut,
    deleteAccount,
    completePreferencesSetup,
  } = useAuth();

  const [nom, setNom] = useState(user?.nom || '');
  const [email, setEmail] = useState(user?.email || '');

  useEffect(() => {
    if (user?.nom) setNom(user.nom);
    if (user?.email) setEmail(user.email);
  }, [user?.nom, user?.email]);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [notice, setNotice] = useState(null);
  const [error, setError] = useState(null);

  async function handleSaveProfile() {
    setError(null);
    setNotice(null);
    setSaving(true);
    try {
      await updateProfile({ nom: nom.trim(), email: email.trim() });
      setNotice('Profil mis à jour.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleFinishOnboarding() {
    await completePreferencesSetup();
    navigation.navigate('Dashboard');
  }

  async function handleClearCache() {
    await storage.clearOfflineCache();
    setNotice('Cache local et historique hors ligne effacés.');
  }

  function handleConfirmDelete() {
    Alert.alert(
      'Supprimer le compte ?',
      'Cette action supprime définitivement votre compte, votre historique, vos favoris et vos conversations.',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            setDeleting(true);
            try {
              await deleteAccount();
            } catch (err) {
              setError(err.message);
              setDeleting(false);
            }
          },
        },
      ]
    );
  }

  const languageLabel =
    user?.preferences?.langue === 'ar'
      ? 'Arabe (RTL)'
      : user?.preferences?.langue === 'en'
        ? 'English'
        : 'Français';

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={28} color={colors.primary} />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.name} numberOfLines={1}>{user?.nom || 'Utilisateur'}</Text>
          <Text style={styles.email} numberOfLines={1}>{user?.email}</Text>
        </View>
      </View>

      {needsPreferencesSetup ? (
        <Card style={styles.onboardingCard}>
          <Badge label="1re connexion" tone="primary" style={styles.badge} />
          <Text style={styles.cardTitle}>Bienvenue sur NutriScan</Text>
          <Text style={styles.cardBody}>
            La configuration complète de la langue (FR/EN/AR), du régime et des allergènes arrive en Phase 3 (FR02). Vous pouvez déjà accéder au tableau de bord.
          </Text>
          <PrimaryButton
            title="Continuer vers l'accueil"
            icon="arrow-forward-outline"
            onPress={handleFinishOnboarding}
          />
        </Card>
      ) : null}

      <NoticeBanner message={notice} tone="success" onDismiss={() => setNotice(null)} />
      <NoticeBanner message={error} tone="error" onDismiss={() => setError(null)} />

      <Card style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Informations personnelles (FR01)</Text>
        <FormInput
          label="Nom"
          value={nom}
          onChangeText={setNom}
          icon="person-outline"
        />
        <FormInput
          label="Adresse e-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          icon="mail-outline"
        />
        <PrimaryButton
          title="Enregistrer les modifications"
          icon="save-outline"
          onPress={handleSaveProfile}
          loading={saving}
        />
      </Card>

      <Card style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Préférences alimentaires (FR02 — Phase 3)</Text>
        <View style={styles.prefRow}>
          <Text style={styles.prefLabel}>Langue</Text>
          <Badge label={languageLabel} tone="neutral" />
        </View>
        <View style={styles.prefRow}>
          <Text style={styles.prefLabel}>Régimes</Text>
          <Text style={styles.prefValue}>
            {user?.preferences?.regimesAlimentaires?.length
              ? user.preferences.regimesAlimentaires.join(', ')
              : 'Aucun configuré'}
          </Text>
        </View>
        <View style={styles.prefRow}>
          <Text style={styles.prefLabel}>Allergènes à éviter</Text>
          <Text style={styles.prefValue}>
            {user?.preferences?.allergenesAEviter?.length
              ? user.preferences.allergenesAEviter.join(', ')
              : 'Aucun configuré'}
          </Text>
        </View>
      </Card>

      <Card style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Données & session (FR13)</Text>
        <PrimaryButton
          title="Effacer le cache local"
          icon="trash-bin-outline"
          variant="secondary"
          onPress={handleClearCache}
          style={styles.buttonGap}
        />
        <PrimaryButton
          title="Se déconnecter"
          icon="log-out-outline"
          variant="secondary"
          onPress={signOut}
          style={styles.buttonGap}
        />
        <PrimaryButton
          title="Supprimer mon compte"
          icon="warning-outline"
          variant="danger"
          onPress={handleConfirmDelete}
          loading={deleting}
        />
      </Card>

      <Text style={styles.attribution}>
        Données produits : Open Food Facts (licence ODbL). NutriScan ne fournit aucun conseil médical ni diagnostic.
      </Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginEnd: spacing.md,
  },
  headerText: {
    flex: 1,
  },
  name: {
    ...typography.title,
    color: colors.text,
  },
  email: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },
  onboardingCard: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primaryBorder,
    marginBottom: spacing.lg,
  },
  badge: {
    marginBottom: spacing.sm,
  },
  cardTitle: {
    ...typography.heading,
    color: colors.primaryDark,
    marginBottom: spacing.xs,
  },
  cardBody: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  sectionCard: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.subheading,
    color: colors.text,
    marginBottom: spacing.md,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceMuted,
    gap: spacing.md,
  },
  prefLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  prefValue: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },
  buttonGap: {
    marginBottom: spacing.sm + 2,
  },
  attribution: {
    ...typography.bodySmall,
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
  },
});
