/* eslint-disable @next/next/no-img-element */
export default function ProductGrid({ store, products, onAdd }) {
  if (!products || products.length === 0) {
    return <div className="empty">No products yet — check back soon.</div>;
  }

  return (
    <div className="product-grid">
      {products.map((p) => (
        <article className="product-card" key={p._id}>
          {p.images?.[0]?.url ? (
            <img
              className="product-card-image"
              src={p.images[0].url}
              alt={p.images[0].alt || p.name}
              loading="lazy"
            />
          ) : (
            <div className="product-card-image" />
          )}
          <div className="product-card-body">
            <h3 className="product-card-name">{p.name}</h3>
            {p.shortDescription ? (
              <div
                style={{ fontSize: 12, color: 'var(--color-text-muted)', lineHeight: 1.4 }}
              >
                {p.shortDescription}
              </div>
            ) : null}
            <div className="product-card-price">
              {store.currency} {Number(p.price).toLocaleString()}
              {p.compareAtPrice && p.compareAtPrice > p.price ? (
                <span className="compare">
                  {store.currency} {Number(p.compareAtPrice).toLocaleString()}
                </span>
              ) : null}
            </div>
            {store.settings?.acceptOrders !== false ? (
              <button
                type="button"
                className="product-card-btn"
                onClick={() => onAdd(p)}
              >
                Add to order
              </button>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
