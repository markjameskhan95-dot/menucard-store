import Link from 'next/link';
import Pricing from '../../components/landing/Pricing.jsx';

export const metadata = {
  title: 'Pricing',
  description: 'Start free, upgrade when your business is ready.',
};

export default function PricingPage() {
  return (
    <main className="container" style={{ padding: '36px 0 48px' }}>
      <p style={{ padding: '0 16px' }}>
        <Link href="/">← Back to home</Link>
      </p>
      <Pricing />
    </main>
  );
}
