const FILTERS = [
  { value: 'all',       label: 'All' },
  { value: 'pending',   label: 'Pending' },
  { value: 'completed', label: 'Completed' },
];

export default function FilterBar({ activeFilter, onFilterChange }) {
  return (
    <div className="filter-tabs" role="tablist">
      {FILTERS.map(f => (
        <button
          key={f.value}
          role="tab"
          aria-selected={activeFilter === f.value}
          className={`filter-tab ${activeFilter === f.value ? 'active' : ''}`}
          onClick={() => onFilterChange(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}