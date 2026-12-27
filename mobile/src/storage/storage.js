import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@nutriscan/auth_token',
  AUTH_USER: '@nutriscan/auth_user',
  ONBOARDING_DONE: '@nutriscan/onboarding_done',
  PREFERENCES: '@nutriscan/preferences',
  HISTORY: '@nutriscan/history',
  PRODUCT_CACHE: '@nutriscan/product_cache',
};

async function readJson(key, fallback = null) {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

async function writeJson(key, value) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export const storage = {
  async getToken() {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    } catch {
      return null;
    }
  },

  async saveSession(token, user) {
    await AsyncStorage.multiSet([
      [STORAGE_KEYS.AUTH_TOKEN, token],
      [STORAGE_KEYS.AUTH_USER, JSON.stringify(user)],
    ]);
  },

  async saveUser(user) {
    await writeJson(STORAGE_KEYS.AUTH_USER, user);
  },

  async getUser() {
    return readJson(STORAGE_KEYS.AUTH_USER, null);
  },

  async clearSession() {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.AUTH_TOKEN,
      STORAGE_KEYS.AUTH_USER,
    ]);
  },

  async getPreferences() {
    return readJson(STORAGE_KEYS.PREFERENCES, null);
  },

  async savePreferences(prefs) {
    await writeJson(STORAGE_KEYS.PREFERENCES, prefs);
  },

  async isOnboardingDone() {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_DONE);
    return value === 'true';
  },

  async setOnboardingDone(done = true) {
    await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_DONE, done ? 'true' : 'false');
  },

  async getHistory() {
    return readJson(STORAGE_KEYS.HISTORY, []);
  },

  async saveHistory(items) {
    await writeJson(STORAGE_KEYS.HISTORY, items);
  },

  async getProductCache() {
    return readJson(STORAGE_KEYS.PRODUCT_CACHE, {});
  },

  async saveProductCache(cache) {
    await writeJson(STORAGE_KEYS.PRODUCT_CACHE, cache);
  },

  // Clears cached products & offline history without logging the user out.
  async clearOfflineCache() {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.PRODUCT_CACHE,
      STORAGE_KEYS.HISTORY,
    ]);
  },
};
