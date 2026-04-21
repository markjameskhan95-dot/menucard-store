export default function CategoryBar({ categories, active, onChange }) {
  if (!categories || categories.length === 0) return null;
  return (
    <div className="category-bar" role="tablist">
      <button
        type="button"
        role="tab"
        aria-selected={active === 'all'}
        className={`category-chip ${active === 'all' ? 'active' : ''}`}
        onClick={() => onChange('all')}
      >
        All
      </button>
      {categories.map((c) => (
        <button
          type="button"
          role="tab"
          aria-selected={active === c._id}
          key={c._id}
          className={`category-chip ${active === c._id ? 'active' : ''}`}
          onClick={() => onChange(c._id)}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
