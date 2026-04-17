export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-wrapper">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        className="search-input"
        placeholder="Search tasks..."
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label="Search tasks"
      />
    </div>
  );
}