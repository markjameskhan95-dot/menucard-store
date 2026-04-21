import './globals.css';

export const metadata = {
  title: {
    default: 'MenuCard — the simplest way to put your business online',
    template: '%s | MenuCard',
  },
  description:
    'MenuCard lets you turn your products or menu into a beautiful mobile-first page that your customers can browse and order from via WhatsApp — no app, no login, no payment setup required.',
  openGraph: {
    type: 'website',
    siteName: 'MenuCard',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export const viewport = {
  themeColor: '#0f766e',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
