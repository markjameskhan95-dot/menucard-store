import Link from 'next/link';

export const metadata = {
  title: 'About',
  description: 'MenuCard helps small businesses sell online without building a whole website.',
};

export default function AboutPage() {
  return (
    <main className="container" style={{ padding: '48px 16px', maxWidth: 720 }}>
      <p>
        <Link href="/">← Back to home</Link>
      </p>
      <h1>About MenuCard</h1>
      <p>
        MenuCard is a lightweight SaaS built for shops, cafes and service businesses that
        want to be online without building a whole e-commerce site. One link, one QR code,
        and every customer can browse your products and place an order via WhatsApp.
      </p>
      <h2>What you get</h2>
      <ul>
        <li>A fast, mobile-first product/menu page on your own subpath.</li>
        <li>A WhatsApp order button that pre-fills the whole message for the customer.</li>
        <li>Simple admin portal to manage categories, products, and orders.</li>
        <li>Automatic QR code so you can print a poster or card for your shop.</li>
      </ul>
      <p>
        Want to try it? <Link href="/#pricing">See pricing</Link> or{' '}
        <Link href="/">visit the homepage</Link>.
      </p>
    </main>
  );
}
