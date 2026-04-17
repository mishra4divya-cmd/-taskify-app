export default function PriorityBadge({ priority }) {
  if (!priority) return null;
  const labels = { high: '🔴 High', medium: '🟡 Medium', low: '🟢 Low' };
  return (
    <span className={`priority-badge ${priority}`}>
      {labels[priority]}
    </span>
  );
}