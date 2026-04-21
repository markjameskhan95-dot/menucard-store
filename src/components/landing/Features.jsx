const FEATURES = [
  {
    title: 'Mobile-first by default',
    body: 'Every page is built for phones first — fast to load, big tap targets, no bloat.',
  },
  {
    title: 'WhatsApp ordering',
    body: 'Customers tap one button and WhatsApp opens with their full order already written.',
  },
  {
    title: 'One link, QR included',
    body: 'Print the auto-generated QR code for your counter, bag, or flyer.',
  },
  {
    title: 'Easy catalog management',
    body: 'Add categories, products, photos, prices. Toggle visibility in one click.',
  },
  {
    title: 'SEO & sharing built-in',
    body: 'Clean slugs, Open Graph previews, JSON-LD — your store looks right on every share.',
  },
  {
    title: 'Zero payment setup',
    body: 'Phase 0 is order-only via WhatsApp. No Stripe, no KYC, no friction.',
  },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <h2>Why MenuCard</h2>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <div className="feature" key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
