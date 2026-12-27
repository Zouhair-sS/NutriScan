import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, FormInput, NoticeBanner, PrimaryButton, ScreenContainer } from '../components';
import { useAuth } from '../context/AuthContext';
import { colors, radii, spacing, typography } from '../theme';
import { validateLoginForm } from '../utils/validators';

export function LoginScreen({ navigation }) {
  const { signIn, sessionNotice, dismissSessionNotice } = useAuth();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setApiError(null);
    dismissSessionNotice();
    const errors = validateLoginForm({ email, motDePasse });
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    try {
      await signIn({ email: email.trim(), motDePasse });
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenContainer contentStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.brandIcon}>
          <Ionicons name="leaf" size={26} color={colors.primary} />
        </View>
        <Text style={styles.brand}>
          Nutri<Text style={styles.brandAccent}>Scan</Text>
        </Text>
        <Text style={styles.subtitle}>
          Scannez, comprenez et choisissez mieux vos produits alimentaires.
        </Text>
      </View>

      <NoticeBanner
        message={sessionNotice}
        tone="warning"
        onDismiss={dismissSessionNotice}
      />
      <NoticeBanner
        message={apiError}
        tone="error"
        onDismiss={() => setApiError(null)}
      />

      <Card style={styles.formCard}>
        <Text style={styles.formTitle}>Connexion</Text>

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
          placeholder="Votre mot de passe"
          secureTextEntry
          autoCapitalize="none"
          autoComplete="password"
          icon="lock-closed-outline"
          error={fieldErrors.motDePasse}
        />

        <Pressable
          onPress={() => navigation.navigate('ForgotPassword')}
          hitSlop={8}
          style={styles.forgotLink}
        >
          <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
        </Pressable>

        <PrimaryButton
          title="Se connecter"
          icon="log-in-outline"
          onPress={handleLogin}
          loading={loading}
        />
      </Card>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Pas encore de compte ?</Text>
        <Pressable onPress={() => navigation.navigate('Register')} hitSlop={8}>
          <Text style={styles.footerLink}>Créer un compte</Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  brandIcon: {
    width: 56,
    height: 56,
    borderRadius: radii.lg,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  brand: {
    ...typography.hero,
    color: colors.text,
  },
  brandAccent: {
    color: colors.primary,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
    maxWidth: 300,
  },
  formCard: {
    padding: spacing.xl,
  },
  formTitle: {
    ...typography.heading,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  forgotLink: {
    alignSelf: 'flex-end',
    marginTop: -spacing.sm,
    marginBottom: spacing.xl,
    minHeight: 32,
    justifyContent: 'center',
  },
  forgotText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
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
