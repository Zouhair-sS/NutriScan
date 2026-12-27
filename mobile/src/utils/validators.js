const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email || '').trim());
}

export function validateRegisterForm({ nom, email, motDePasse, confirmMotDePasse }) {
  const errors = {};
  const trimmedName = String(nom || '').trim();
  const trimmedEmail = String(email || '').trim();
  const pwd = String(motDePasse || '');

  if (trimmedName.length < 2) {
    errors.nom = 'Le nom doit contenir au moins 2 caractères.';
  }
  if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
    errors.email = "Veuillez saisir une adresse e-mail valide.";
  }
  if (pwd.length < 8) {
    errors.motDePasse = 'Le mot de passe doit contenir au moins 8 caractères.';
  }
  if (confirmMotDePasse !== undefined && pwd !== String(confirmMotDePasse)) {
    errors.confirmMotDePasse = 'Les mots de passe ne correspondent pas.';
  }

  return errors;
}

export function validateLoginForm({ email, motDePasse }) {
  const errors = {};
  if (!String(email || '').trim() || !isValidEmail(email)) {
    errors.email = "Veuillez saisir une adresse e-mail valide.";
  }
  if (!String(motDePasse || '')) {
    errors.motDePasse = 'Veuillez saisir votre mot de passe.';
  }
  return errors;
}
