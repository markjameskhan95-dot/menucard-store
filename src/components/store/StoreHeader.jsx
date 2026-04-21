/* eslint-disable @next/next/no-img-element */
export default function StoreHeader({ store }) {
  return (
    <>
      {store.bannerUrl ? (
        <img className="store-banner" src={store.bannerUrl} alt={`${store.name} banner`} />
      ) : (
        <div className="store-banner" />
      )}
      <div className="store-header">
        {store.logoUrl ? (
          <img className="store-logo" src={store.logoUrl} alt={`${store.name} logo`} />
        ) : (
          <div
            className="store-logo"
            style={{
              display: 'grid',
              placeItems: 'center',
              color: '#fff',
              background: store.theme?.primaryColor || 'var(--color-primary)',
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            {store.name?.[0] || 'M'}
          </div>
        )}
        <div className="store-head-info">
          <h1>{store.name}</h1>
          {store.description ? <p>{store.description}</p> : null}
        </div>
      </div>
    </>
  );
}
