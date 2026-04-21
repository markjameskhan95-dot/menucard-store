export default function CartBar({ currency, items, onOpen }) {
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  return (
    <div className="cart-bar">
      <div className="cart-bar-inner">
        <div className="cart-summary">
          <span>{totalQty} item{totalQty === 1 ? '' : 's'}</span>
          <strong>
            {currency} {total.toLocaleString()}
          </strong>
        </div>
        <div style={{ flex: 1 }} />
        <button type="button" className="btn" onClick={onOpen}>
          Review order
        </button>
      </div>
    </div>
  );
}
