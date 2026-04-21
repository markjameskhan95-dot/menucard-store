import { listStoreSlugs, SITE_URL } from '../lib/api.js';

export default async function sitemap() {
  const stores = (await listStoreSlugs()) || [];

  const staticUrls = [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/pricing`, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const storeUrls = stores.map((s) => ({
    url: `${SITE_URL}/s/${s.slug}`,
    lastModified: s.updatedAt ? new Date(s.updatedAt) : undefined,
    changeFrequency: 'daily',
    priority: 0.9,
  }));

  return [...staticUrls, ...storeUrls];
}
