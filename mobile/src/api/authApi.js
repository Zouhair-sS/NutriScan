import { apiRequest } from './client';

export const authApi = {
  checkHealth() {
    return apiRequest('/health', { auth: false, timeoutMs: 5000 });
  },

  register({ nom, email, motDePasse }) {
    return apiRequest('/auth/register', {
      method: 'POST',
      auth: false,
      body: { nom, email, motDePasse },
    });
  },

  login({ email, motDePasse }) {
    return apiRequest('/auth/login', {
      method: 'POST',
      auth: false,
      body: { email, motDePasse },
    });
  },

  forgotPassword(email) {
    return apiRequest('/auth/forgot-password', {
      method: 'POST',
      auth: false,
      body: { email },
    });
  },

  getMe() {
    return apiRequest('/auth/me', { notifyOn401: false });
  },

  updateProfile({ nom, email }) {
    return apiRequest('/auth/profile', {
      method: 'PUT',
      body: { nom, email },
    });
  },

  changePassword({ motDePasseActuel, nouveauMotDePasse }) {
    return apiRequest('/auth/password', {
      method: 'PUT',
      body: { motDePasseActuel, nouveauMotDePasse },
    });
  },

  deleteAccount() {
    return apiRequest('/auth/account', {
      method: 'DELETE',
    });
  },
};
