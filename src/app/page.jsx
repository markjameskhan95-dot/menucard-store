import Link from 'next/link';
import Hero from '../components/landing/Hero.jsx';
import Features from '../components/landing/Features.jsx';
import Pricing from '../components/landing/Pricing.jsx';

export const metadata = {
  title: 'MenuCard — beautiful menus & product pages in minutes',
  description:
    'Put your business online in minutes. Share a single link or QR code, let customers browse your products or menu, and take orders via WhatsApp — no payment setup required.',
};

export default function HomePage() {
  return (
    <>
      <nav className="landing-nav">
        <div className="landing-nav-inner container">
          <div className="landing-brand">
            <span className="landing-brand-dot" />
            MenuCard
          </div>
          <div className="landing-nav-links">
            <Link href="/#features">Features</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/about">About</Link>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <Features />
        <Pricing />
      </main>

      <footer className="landing-footer">
        <div className="container">
          © {new Date().getFullYear()} MenuCard. Built for small businesses.
        </div>
      </footer>
    </>
  );
}
