import Link from 'next/link';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1>Put your whole menu online in 5 minutes.</h1>
        <p>
          One link, one QR code. Your customers browse your products or menu from their phone
          and send you the order via WhatsApp — no app, no login, no payment setup.
        </p>
        <div className="cta-row">
          <Link className="btn" href="/pricing">
            Get started free
          </Link>
          <Link className="btn secondary" href="/about">
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}
