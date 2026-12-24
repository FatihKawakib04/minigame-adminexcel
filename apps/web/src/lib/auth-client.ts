// Typed auth & API client for Next.js React components (strangler replacement for window.AES).
// Access token lives in memory only; refresh token rotates via httpOnly cookie `aes_rt`.
// Concurrent refreshes share one in-flight promise to avoid StrictMode double-effect rotation races.

export interface AuthUser {
  id: string;
  email: string;
  nama?: string | null;
  foto?: string | null;
  admin: boolean;
}

export interface ApiError extends Error {
  status: number;
  body: unknown;
}

export type AuthListener = (user: AuthUser | null, prev: AuthUser | null) => void;

export interface GoogleButtonCallbacks {
  onStart?: () => void;
  onSuccess?: (user: AuthUser) => void;
  onError?: (err: unknown) => void;
}

interface GisWindow extends Window {
  google?: {
    accounts?: {
      id?: {
        initialize: (cfg: {
          client_id: string;
          nonce: string;
          ux_mode: 'popup';
          callback: (resp: { credential: string }) => void;
        }) => void;
        renderButton: (el: HTMLElement, opts: Record<string, unknown>) => void;
      };
    };
  };
}

let accessToken: string | null = null;
let currentUser: AuthUser | null = null;
let refreshInFlight: Promise<string | null> | null = null;
let gisLoadPromise: Promise<void> | null = null;
let gisInitializedClientId: string | null = null;
const listeners = new Set<AuthListener>();

function normalizeApiPath(path: string): string {
  if (path.startsWith('/api/') || path === '/api') return path;
  return `/api${path.startsWith('/') ? path : `/${path}`}`;
}

function authHeaders(): Record<string, string> {
  return accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
}

function notify(prev: AuthUser | null): void {
  listeners.forEach((fn) => fn(currentUser, prev));
}

export function getAuthUser(): AuthUser | null {
  return currentUser;
}

export function getAccessToken(): string | null {
  return accessToken;
}

export function isAdmin(): boolean {
  return Boolean(currentUser?.admin);
}

export function onAuthChange(listener: AuthListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// Single-flight refresh: all concurrent callers share one POST /api/auth/refresh request.
export function refreshAccessToken(): Promise<string | null> {
  if (refreshInFlight) return refreshInFlight;
  refreshInFlight = (async () => {
    try {
      const res = await fetch('/api/auth/refresh', { method: 'POST', credentials: 'include' });
      if (!res.ok) {
        accessToken = null;
        return null;
      }
      const data = (await res.json()) as { accessToken?: string };
      accessToken = data.accessToken ?? null;
      return accessToken;
    } catch {
      return null;
    } finally {
      refreshInFlight = null;
    }
  })();
  return refreshInFlight;
}

export async function apiFetch(
  path: string,
  opts: RequestInit & { retry?: boolean } = {},
): Promise<Response> {
  const url = normalizeApiPath(path);
  const { retry = true, headers, ...rest } = opts;
  const send = () =>
    fetch(url, {
      ...rest,
      credentials: 'include',
      headers: {
        ...(rest.body && !(rest.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
        ...authHeaders(),
        ...(headers || {}),
      },
    });

  let res = await send();
  if (res.status === 401 && retry) {
    const nextToken = await refreshAccessToken();
    if (nextToken) {
      res = await send();
    }
  }
  return res;
}

export async function apiJson<T>(
  path: string,
  opts: RequestInit & { retry?: boolean } = {},
): Promise<T> {
  const res = await apiFetch(path, opts);
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    const msg =
      (body && typeof body === 'object' && (('message' in body && body.message) || ('error' in body && body.error))) ||
      `HTTP ${res.status}`;
    const err = new Error(String(msg)) as ApiError;
    err.status = res.status;
    err.body = body;
    throw err;
  }
  return body as T;
}

export async function initSession(): Promise<AuthUser | null> {
  const prev = currentUser;
  if (accessToken) {
    const res = await fetch('/api/auth/me', { headers: authHeaders(), credentials: 'include' });
    if (res.ok) {
      const j = (await res.json()) as { user?: AuthUser };
      if (j.user) {
        currentUser = j.user;
        notify(prev);
        return currentUser;
      }
    }
  }

  const nextToken = await refreshAccessToken();
  if (nextToken) {
    const res = await fetch('/api/auth/me', { headers: authHeaders(), credentials: 'include' });
    if (res.ok) {
      const j = (await res.json()) as { user?: AuthUser };
      if (j.user) {
        currentUser = j.user;
        notify(prev);
        return currentUser;
      }
    }
  }

  accessToken = null;
  currentUser = null;
  notify(prev);
  return null;
}

export async function logout(): Promise<void> {
  try {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
  } catch {
    // Clear local state even if network logout fails.
  }
  const prev = currentUser;
  accessToken = null;
  currentUser = null;
  notify(prev);
}

export async function deleteAccount(): Promise<void> {
  await apiJson('/account', { method: 'DELETE' });
  await logout();
}

export function loadGisScript(): Promise<void> {
  const win = window as GisWindow;
  if (win.google?.accounts?.id) return Promise.resolve();
  if (gisLoadPromise) return gisLoadPromise;
  gisLoadPromise = new Promise<void>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      gisLoadPromise = null;
      reject(new Error('Tidak bisa memuat Google. Cek internet.'));
    };
    document.head.appendChild(s);
  });
  return gisLoadPromise;
}

async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function renderGoogleButton(
  container: HTMLElement,
  callbacks: GoogleButtonCallbacks = {},
): Promise<void> {
  const cfgRes = await fetch('/api/auth/config');
  if (!cfgRes.ok) throw new Error('Gagal memuat konfigurasi login Google.');
  const cfg = (await cfgRes.json()) as { googleClientId: string };
  await loadGisScript();
  const win = window as GisWindow;
  const gis = win.google?.accounts?.id;
  if (!gis) throw new Error('Google Identity Services tidak tersedia.');

  if (gisInitializedClientId !== cfg.googleClientId) {
    const rawNonce = [...crypto.getRandomValues(new Uint8Array(16))]
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const hashedNonce = await sha256Hex(rawNonce);
    gis.initialize({
      client_id: cfg.googleClientId,
      nonce: hashedNonce,
      ux_mode: 'popup',
      callback: async (resp) => {
        try {
          callbacks.onStart?.();
          const res = await fetch('/api/auth/google', {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ credential: resp.credential }),
          });
          if (!res.ok) throw new Error(`Login gagal (${res.status})`);
          const data = (await res.json()) as { accessToken: string; user: AuthUser };
          const prev = currentUser;
          accessToken = data.accessToken;
          currentUser = data.user;
          notify(prev);
          callbacks.onSuccess?.(data.user);
        } catch (err) {
          callbacks.onError?.(err);
        }
      },
    });
    gisInitializedClientId = cfg.googleClientId;
  }

  container.innerHTML = '';
  gis.renderButton(container, {
    type: 'standard',
    theme: 'filled_blue',
    size: 'large',
    text: 'signin_with',
    shape: 'pill',
    locale: 'id',
    width: Math.min(300, Math.max(200, container.clientWidth || 260)),
  });
}

// Test helper to reset module-level auth state cleanly between Vitest cases.
export function __resetAuthForTest(): void {
  accessToken = null;
  currentUser = null;
  refreshInFlight = null;
  gisInitializedClientId = null;
  listeners.clear();
}
