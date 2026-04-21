/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';
import { postOrder } from '../../lib/api.js';
import { buildWhatsAppUrl } from '../../lib/whatsapp.js';

export default function CartDrawer({ store, items, onClose, onQty, onClear }) {
  const [customer, setCustomer] = useState({ name: '', phone: '', note: '' });
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  function onCustomer(field) {
    return (e) => setCustomer((c) => ({ ...c, [field]: e.target.value }));
  }

  function placeOrder(e) {
    e.preventDefault();
    const wa = buildWhatsAppUrl({ store, items, customer });
    postOrder({
      storeId: store._id,
      customer,
      items,
      subtotal: total,
      total,
    });
    if (wa) {
      window.open(wa, '_blank', 'noopener,noreferrer');
    }
    onClear();
    onClose();
  }

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 style={{ margin: 0, fontSize: 18 }}>Your order</h2>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className="drawer-items">
          {items.map((i) => (
            <div className="drawer-item" key={i.productId}>
              {i.image ? (
                <img src={i.image} alt="" className="drawer-item-img" />
              ) : (
                <div className="drawer-item-img" />
              )}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="drawer-item-name">{i.name}</div>
                <div className="drawer-item-sub">
                  {store.currency} {Number(i.price).toLocaleString()} each
                </div>
              </div>
              <div className="qty">
                <button type="button" onClick={() => onQty(i.productId, i.qty - 1)}>
                  −
                </button>
                <span style={{ minWidth: 22, textAlign: 'center' }}>{i.qty}</span>
                <button type="button" onClick={() => onQty(i.productId, i.qty + 1)}>
                  +
                </button>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            padding: '10px 0',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            justifyContent: 'space-between',
            fontWeight: 700,
            marginBottom: 8,
          }}
        >
          <span>Total</span>
          <span>
            {store.currency} {total.toLocaleString()}
          </span>
        </div>

        <form onSubmit={placeOrder}>
          <div className="field">
            <label>Your name</label>
            <input required value={customer.name} onChange={onCustomer('name')} />
          </div>
          <div className="field">
            <label>WhatsApp number</label>
            <input
              required
              type="tel"
              placeholder="+92 300 0000000"
              value={customer.phone}
              onChange={onCustomer('phone')}
            />
          </div>
          <div className="field">
            <label>Note (optional)</label>
            <textarea rows={2} value={customer.note} onChange={onCustomer('note')} />
          </div>
          <button type="submit" className="btn wa block">
            Send order via WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
