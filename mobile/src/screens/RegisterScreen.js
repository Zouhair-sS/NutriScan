import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Card, FormInput, NoticeBanner, PrimaryButton, ScreenContainer } from '../components';
import { useAuth } from '../context/AuthContext';
import { colors, spacing, typography } from '../theme';
import { validateRegisterForm } from '../utils/validators';

export function RegisterScreen({ navigation }) {
  const { signUp } = useAuth();
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [confirmMotDePasse, setConfirmMotDePasse] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    setApiError(null);
    const errors = validateRegisterForm({ nom, email, motDePasse, confirmMotDePasse });
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    try {
      await signUp({ nom: nom.trim(), email: email.trim(), motDePasse });
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>Créer un compte</Text>
        <Text style={styles.subtitle}>
          Enregistrez votre historique, vos favoris et vos préférences alimentaires.
        </Text>
      </View>

      <NoticeBanner
        message={apiError}
        tone="error"
        onDismiss={() => setApiError(null)}
      />

      <Card style={styles.formCard}>
        <FormInput
          label="Nom complet"
          value={nom}
          onChangeText={setNom}
          placeholder="Ex. Zouhair Khayour"
          autoComplete="name"
          icon="person-outline"
          error={fieldErrors.nom}
        />

        <FormInput
          label="Adresse e-mail"
          value={email}
          onChangeText={setEmail}
          placeholder="nom@exemple.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          icon="mail-outline"
          error={fieldErrors.email}
        />

        <FormInput
          label="Mot de passe"
          value={motDePasse}
          onChangeText={setMotDePasse}
          placeholder="Au moins 8 caractères"
          secureTextEntry
          autoCapitalize="none"
          icon="lock-closed-outline"
          error={fieldErrors.motDePasse}
        />

        <FormInput
          label="Confirmer le mot de passe"
          value={confirmMotDePasse}
          onChangeText={setConfirmMotDePasse}
          placeholder="Répétez votre mot de passe"
          secureTextEntry
          autoCapitalize="none"
          icon="shield-checkmark-outline"
          error={fieldErrors.confirmMotDePasse}
        />

        <PrimaryButton
          title="S'inscrire"
          icon="person-add-outline"
          onPress={handleRegister}
          loading={loading}
        />
      </Card>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Vous avez déjà un compte ?</Text>
        <Pressable onPress={() => navigation.navigate('Login')} hitSlop={8}>
          <Text style={styles.footerLink}>Se connecter</Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.title,
    color: colors.text,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  formCard: {
    padding: spacing.xl,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xxl,
    gap: spacing.xs + 2,
  },
  footerText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  footerLink: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
});
