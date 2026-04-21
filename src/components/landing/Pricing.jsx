import Link from 'next/link';

const PLANS = [
  {
    code: 'FREE',
    name: 'Free',
    price: '$0',
    highlighted: true,
    features: ['Up to 50 products', '10 categories', '3 images per product', 'WhatsApp ordering', 'QR code'],
    cta: 'Start free',
  },
  {
    code: 'PRO',
    name: 'Pro',
    price: 'Coming soon',
    features: ['Unlimited products', 'Custom domain', 'Analytics dashboard', 'Priority support'],
    cta: 'Notify me',
  },
  {
    code: 'BUSINESS',
    name: 'Business',
    price: 'Coming soon',
    features: ['Multi-store', 'Staff roles', 'Integrations', 'Dedicated support'],
    cta: 'Notify me',
  },
];

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <h2>Pricing</h2>
        <div className="pricing-grid">
          {PLANS.map((p) => (
            <div className={`plan ${p.highlighted ? 'highlighted' : ''}`} key={p.code}>
              <h3 style={{ margin: 0 }}>{p.name}</h3>
              <div className="price">{p.price}</div>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link className="btn block" href="/">
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
