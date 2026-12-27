import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { authApi } from '../api/authApi';
import { Card, FormInput, NoticeBanner, PrimaryButton, ScreenContainer } from '../components';
import { colors, spacing, typography } from '../theme';
import { isValidEmail } from '../utils/validators';

export function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [fieldError, setFieldError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setApiError(null);
    setSuccessMessage(null);

    if (!isValidEmail(email)) {
      setFieldError('Veuillez saisir une adresse e-mail valide.');
      return;
    }

    setFieldError(null);
    setLoading(true);
    try {
      const response = await authApi.forgotPassword(email.trim());
      setSuccessMessage(
        response?.message ||
          'Si un compte correspond à cette adresse e-mail, des instructions ont été envoyées.'
      );
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>Mot de passe oublié</Text>
        <Text style={styles.subtitle}>
          Saisissez votre adresse e-mail pour recevoir les instructions de réinitialisation.
        </Text>
      </View>

      <NoticeBanner message={successMessage} tone="success" />
      <NoticeBanner message={apiError} tone="error" onDismiss={() => setApiError(null)} />

      <Card style={styles.formCard}>
        <FormInput
          label="Adresse e-mail"
          value={email}
          onChangeText={setEmail}
          placeholder="nom@exemple.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          icon="mail-outline"
          error={fieldError}
        />

        <PrimaryButton
          title="Envoyer les instructions"
          icon="send-outline"
          onPress={handleSubmit}
          loading={loading}
          style={styles.submitButton}
        />

        <PrimaryButton
          title="Retour à la connexion"
          variant="ghost"
          onPress={() => navigation.goBack()}
        />
      </Card>

      <Text style={styles.note}>
        Note v1 : l’envoi réel d’e-mails nécessite un fournisseur SMTP. L’API renvoie toujours une réponse neutre pour protéger les comptes.
      </Text>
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
  submitButton: {
    marginBottom: spacing.sm,
  },
  note: {
    ...typography.bodySmall,
    color: colors.textMuted,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
});
