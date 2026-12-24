import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  __resetAuthForTest,
  apiFetch,
  apiJson,
  getAccessToken,
  refreshAccessToken,
} from './auth-client';

describe('auth-client', () => {
  afterEach(() => {
    __resetAuthForTest();
    vi.restoreAllMocks();
  });

  it('deduplicates concurrent refreshAccessToken calls into a single request', async () => {
    let resolveFetch!: (res: Response) => void;
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        }),
    );

    const p1 = refreshAccessToken();
    const p2 = refreshAccessToken();
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    resolveFetch(
      new Response(JSON.stringify({ accessToken: 'tok-123' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const [t1, t2] = await Promise.all([p1, p2]);
    expect(t1).toBe('tok-123');
    expect(t2).toBe('tok-123');
    expect(getAccessToken()).toBe('tok-123');
  });

  it('prefixes relative paths with /api and retries once on 401 after refresh', async () => {
    let callCount = 0;
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url === '/api/auth/refresh') {
        return new Response(JSON.stringify({ accessToken: 'fresh-token' }), { status: 200 });
      }
      callCount++;
      if (callCount === 1) {
        return new Response(JSON.stringify({ message: 'expired' }), { status: 401 });
      }
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    });

    const data = await apiJson<{ ok: boolean }>('/profile');
    expect(data).toEqual({ ok: true });
    expect(fetchSpy).toHaveBeenCalledWith('/api/profile', expect.anything());
    expect(fetchSpy).toHaveBeenCalledWith('/api/auth/refresh', expect.anything());
    expect(callCount).toBe(2);
  });

  it('does not retry when retry=false', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ message: 'unauthorized' }), { status: 401 }),
    );
    const res = await apiFetch('/api/admin/ringkas', { retry: false });
    expect(res.status).toBe(401);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});
