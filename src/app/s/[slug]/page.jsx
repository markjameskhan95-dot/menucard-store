import { notFound } from 'next/navigation';
import { getStoreBySlug, SITE_URL } from '../../../lib/api.js';
import StorePage from '../../../components/store/StorePage.jsx';

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getStoreBySlug(slug);
  if (!data) return { title: 'Store not found' };
  const { store } = data;
  const url = `${SITE_URL}/s/${store.slug}`;
  return {
    title: store.name,
    description: store.description || `${store.name} — shop online and order via WhatsApp.`,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      title: store.name,
      description: store.description || `${store.name} — order via WhatsApp.`,
      url,
      images: store.bannerUrl ? [{ url: store.bannerUrl }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: store.name,
      description: store.description || '',
      images: store.bannerUrl ? [store.bannerUrl] : undefined,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const data = await getStoreBySlug(slug);
  if (!data) notFound();

  const { store, categories, products } = data;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: store.name,
    description: store.description,
    url: `${SITE_URL}/s/${store.slug}`,
    image: store.bannerUrl || store.logoUrl,
    address: store.contact?.address
      ? { '@type': 'PostalAddress', streetAddress: store.contact.address }
      : undefined,
    telephone: store.contact?.phone,
    sameAs: [store.social?.instagram, store.social?.facebook, store.social?.website].filter(
      Boolean,
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StorePage store={store} categories={categories} products={products} />
    </>
  );
}
