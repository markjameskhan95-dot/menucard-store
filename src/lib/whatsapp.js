function stripPhone(num) {
  return (num || '').replace(/[^0-9]/g, '');
}

export function buildWhatsAppUrl({ store, items, customer }) {
  const waNumber =
    stripPhone(store.whatsappNumber) ||
    stripPhone(store.contact?.whatsapp) ||
    stripPhone(store.contact?.phone);

  if (!waNumber) return null;

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const lines = [
    `Hello! I'd like to place an order from *${store.name}*:`,
    '',
    ...items.map((i) => {
      const variant = i.attributes?.variant ? ` (${i.attributes.variant})` : '';
      const sub = (i.price * i.qty).toLocaleString();
      return `• ${i.qty}x ${i.name}${variant} — ${store.currency} ${sub}`;
    }),
    '',
    `*Total: ${store.currency} ${total.toLocaleString()}*`,
    customer?.name ? `Name: ${customer.name}` : '',
    customer?.phone ? `Phone: ${customer.phone}` : '',
    customer?.note ? `Note: ${customer.note}` : '',
  ].filter(Boolean);

  return `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
