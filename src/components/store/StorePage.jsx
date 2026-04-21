'use client';

import { useEffect, useMemo, useState } from 'react';
import StoreHeader from './StoreHeader.jsx';
import CategoryBar from './CategoryBar.jsx';
import ProductGrid from './ProductGrid.jsx';
import CartBar from './CartBar.jsx';
import CartDrawer from './CartDrawer.jsx';
import { logVisit } from '../../lib/api.js';

export default function StorePage({ store, categories, products }) {
  const [activeCat, setActiveCat] = useState('all');
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    logVisit(store._id);
  }, [store._id]);

  const visibleProducts = useMemo(() => {
    if (activeCat === 'all') return products;
    return products.filter((p) => (p.categoryIds || []).includes(activeCat));
  }, [products, activeCat]);

  function addToCart(product) {
    setCart((items) => {
      const existing = items.find((i) => i.productId === product._id);
      if (existing) {
        return items.map((i) =>
          i.productId === product._id ? { ...i, qty: i.qty + 1 } : i,
        );
      }
      return [
        ...items,
        {
          productId: product._id,
          name: product.name,
          price: product.price,
          qty: 1,
          image: product.images?.[0]?.url,
        },
      ];
    });
  }

  function setQty(productId, qty) {
    setCart((items) =>
      qty <= 0
        ? items.filter((i) => i.productId !== productId)
        : items.map((i) => (i.productId === productId ? { ...i, qty } : i)),
    );
  }

  return (
    <div className="store-shell">
      <StoreHeader store={store} />
      <CategoryBar
        categories={categories}
        active={activeCat}
        onChange={(id) => setActiveCat(id)}
      />
      <ProductGrid
        store={store}
        products={visibleProducts}
        onAdd={addToCart}
      />

      {cart.length > 0 ? (
        <CartBar
          currency={store.currency}
          items={cart}
          onOpen={() => setDrawerOpen(true)}
        />
      ) : null}

      {drawerOpen ? (
        <CartDrawer
          store={store}
          items={cart}
          onClose={() => setDrawerOpen(false)}
          onQty={setQty}
          onClear={() => setCart([])}
        />
      ) : null}
    </div>
  );
}
