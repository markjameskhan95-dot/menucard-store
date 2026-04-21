export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3001';

/** GET a public endpoint on the backend (runs on the server).
 *  Network errors are swallowed and return `null` so the page/sitemap can
 *  still build when the backend is offline. */
export async function publicGet(path, { revalidate = 3600 } = {}) {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      next: { revalidate },
    });
    if (!res.ok) return null;
    const body = await res.json();
    return body?.data ?? null;
  } catch {
    return null;
  }
}

export async function getStoreBySlug(slug) {
  return publicGet(`/public/store/${encodeURIComponent(slug)}`);
}

export async function listStoreSlugs() {
  return publicGet('/public/slugs', { revalidate: 3600 });
}

/** POST an order — runs in the browser, silently swallows failures. */
export async function postOrder(payload) {
  try {
    await fetch(`${API_URL}/public/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    /* ignore */
  }
}

export async function logVisit(storeId) {
  try {
    await fetch(`${API_URL}/public/visits/${storeId}`, {
      method: 'POST',
      keepalive: true,
    });
  } catch {
    /* ignore */
  }
}
