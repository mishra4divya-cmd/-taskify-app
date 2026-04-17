export default function StatsBar({ tasks }) {
  const total     = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending   = total - completed;
  const percent   = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <>
      <div className="stats-bar">
        <div className="stat-card glass-card">
          <div className="stat-number">{total}</div>
          <div className="stat-label">Total</div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-number" style={{ color: 'var(--priority-low)' }}>
            {completed}
          </div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-number" style={{ color: 'var(--priority-medium)' }}>
            {pending}
          </div>
          <div className="stat-label">Pending</div>
        </div>
      </div>
      {total > 0 && (
        <div className="progress-wrapper glass-card">
          <div className="progress-top">
            <span>Overall Progress</span>
            <span>{percent}% complete</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>
      )}
    </>
  );
}