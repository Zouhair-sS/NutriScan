import { Platform } from 'react-native';
import { storage } from '../storage/storage';

const DEFAULT_TIMEOUT_MS = 12000;

function resolveApiBaseUrl() {
  const configured = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  // Safe fallback for local web/emulator previews; physical phones must set .env.
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:5080/api';
  }
  return 'http://localhost:5080/api';
}

export const API_BASE_URL = resolveApiBaseUrl();

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'UNKNOWN', details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

let unauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

function extractErrorMessage(payload, status) {
  if (payload && typeof payload === 'object') {
    if (typeof payload.message === 'string' && payload.message.trim()) {
      return payload.message;
    }
    if (payload.errors && typeof payload.errors === 'object') {
      const firstField = Object.values(payload.errors)[0];
      if (Array.isArray(firstField) && firstField.length > 0) {
        return String(firstField[0]);
      }
    }
  }

  if (status === 401) return 'Votre session a expiré. Veuillez vous reconnecter.';
  if (status === 404) return 'Ressource introuvable.';
  if (status === 503) return 'Service temporairement indisponible. Réessayez plus tard.';
  if (status >= 500) return 'Erreur serveur inattendue. Veuillez réessayer.';
  return 'Impossible de finaliser la requête.';
}

export async function apiRequest(
  path,
  {
    method = 'GET',
    body,
    auth = true,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    notifyOn401 = true,
  } = {}
) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const headers = {
    Accept: 'application/json',
  };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = await storage.getToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch (err) {
    clearTimeout(timeoutId);
    if (err?.name === 'AbortError') {
      throw new ApiError(
        'Le serveur met trop de temps à répondre. Vérifiez votre connexion.',
        { status: 0, code: 'TIMEOUT' }
      );
    }
    throw new ApiError(
      'Aucune connexion au serveur NutriScan. Vérifiez le Wi-Fi et l’adresse API.',
      { status: 0, code: 'NETWORK_ERROR' }
    );
  } finally {
    clearTimeout(timeoutId);
  }

  const rawText = await response.text();
  let data = null;
  if (rawText) {
    try {
      data = JSON.parse(rawText);
    } catch {
      data = { message: rawText };
    }
  }

  if (!response.ok) {
    if (response.status === 401 && notifyOn401 && auth && typeof unauthorizedHandler === 'function') {
      unauthorizedHandler();
    }
    throw new ApiError(extractErrorMessage(data, response.status), {
      status: response.status,
      code: response.status === 401 ? 'UNAUTHORIZED' : 'HTTP_ERROR',
      details: data,
    });
  }

  return data;
}
