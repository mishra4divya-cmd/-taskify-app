export default function ActionButtons({ onEdit, onDelete }) {
  return (
    <div className="task-actions">
      <button
        className="action-btn edit"
        onClick={onEdit}
        title="Edit task"
        aria-label="Edit task"
      >
        ✏️
      </button>
      <button
        className="action-btn delete"
        onClick={onDelete}
        title="Delete task"
        aria-label="Delete task"
      >
        🗑️
      </button>
    </div>
  );
}