import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '../api/authApi';
import { setUnauthorizedHandler } from '../api/client';
import { storage } from '../storage/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  const [isOffline, setIsOffline] = useState(false);
  const [sessionNotice, setSessionNotice] = useState(null);
  const [needsPreferencesSetup, setNeedsPreferencesSetup] = useState(false);

  const clearAuthState = useCallback(async (notice = null) => {
    await storage.clearSession();
    setToken(null);
    setUser(null);
    setNeedsPreferencesSetup(false);
    setSessionNotice(notice);
  }, []);

  // Register global 401 handler so any expired token redirects cleanly to Login.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearAuthState('Votre session a expiré. Veuillez vous reconnecter.');
    });
    return () => setUnauthorizedHandler(null);
  }, [clearAuthState]);

  // Figure 3 Splash check: "Session valide ?"
  useEffect(() => {
    let active = true;

    async function bootstrapSession() {
      try {
        const [savedToken, cachedUser, onboardingDone] = await Promise.all([
          storage.getToken(),
          storage.getUser(),
          storage.isOnboardingDone(),
        ]);

        if (!savedToken) {
          return;
        }

        if (active) {
          setToken(savedToken);
          if (cachedUser) setUser(cachedUser);
        }

        try {
          const freshUser = await authApi.getMe();
          if (!active) return;
          await storage.saveUser(freshUser);
          setUser(freshUser);
          setIsOffline(false);
          setNeedsPreferencesSetup(Boolean(freshUser.estPremiereConnexion && !onboardingDone));
        } catch (err) {
          if (!active) return;
          if (err.status === 401 || err.status === 404) {
            await clearAuthState('Votre session a expiré. Veuillez vous reconnecter.');
          } else if (cachedUser) {
            // Keep cached session accessible offline (e.g., History & Dashboard).
            setIsOffline(true);
            setNeedsPreferencesSetup(Boolean(cachedUser.estPremiereConnexion && !onboardingDone));
          } else {
            await clearAuthState('Impossible de vérifier la session hors ligne.');
          }
        }
      } finally {
        if (active) setIsBootstrapping(false);
      }
    }

    bootstrapSession();
    return () => {
      active = false;
    };
  }, [clearAuthState]);

  const signIn = useCallback(async ({ email, motDePasse }) => {
    const response = await authApi.login({ email, motDePasse });
    const onboardingDone = await storage.isOnboardingDone();
    await storage.saveSession(response.token, response.user);
    setToken(response.token);
    setUser(response.user);
    setIsOffline(false);
    setSessionNotice(null);
    setNeedsPreferencesSetup(Boolean(response.user?.estPremiereConnexion && !onboardingDone));
    return response.user;
  }, []);

  const signUp = useCallback(async ({ nom, email, motDePasse }) => {
    const response = await authApi.register({ nom, email, motDePasse });
    await storage.setOnboardingDone(false);
    await storage.saveSession(response.token, response.user);
    setToken(response.token);
    setUser(response.user);
    setIsOffline(false);
    setSessionNotice(null);
    // Figure 3: "1re connexion ?" -> redirect to Preferences before Dashboard
    setNeedsPreferencesSetup(true);
    return response.user;
  }, []);

  const signOut = useCallback(async () => {
    await clearAuthState(null);
  }, [clearAuthState]);

  const refreshProfile = useCallback(async () => {
    const freshUser = await authApi.getMe();
    await storage.saveUser(freshUser);
    setUser(freshUser);
    setIsOffline(false);
    return freshUser;
  }, []);

  const updateProfile = useCallback(async ({ nom, email }) => {
    const updatedUser = await authApi.updateProfile({ nom, email });
    await storage.saveUser(updatedUser);
    setUser(updatedUser);
    setIsOffline(false);
    return updatedUser;
  }, []);

  const deleteAccount = useCallback(async () => {
    await authApi.deleteAccount();
    await storage.clearOfflineCache();
    await storage.setOnboardingDone(false);
    await clearAuthState('Votre compte a bien été supprimé.');
  }, [clearAuthState]);

  const completePreferencesSetup = useCallback(async () => {
    await storage.setOnboardingDone(true);
    setNeedsPreferencesSetup(false);
  }, []);

  const dismissSessionNotice = useCallback(() => {
    setSessionNotice(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      isBootstrapping,
      isOffline,
      sessionNotice,
      needsPreferencesSetup,
      signIn,
      signUp,
      signOut,
      refreshProfile,
      updateProfile,
      deleteAccount,
      completePreferencesSetup,
      dismissSessionNotice,
    }),
    [
      user,
      token,
      isBootstrapping,
      isOffline,
      sessionNotice,
      needsPreferencesSetup,
      signIn,
      signUp,
      signOut,
      refreshProfile,
      updateProfile,
      deleteAccount,
      completePreferencesSetup,
      dismissSessionNotice,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return ctx;
}
