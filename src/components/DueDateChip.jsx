import { formatDate, isOverdue } from '../utils/taskUtils';

export default function DueDateChip({ dueDate }) {
  if (!dueDate) return null;
  const overdue = isOverdue(dueDate);
  return (
    <span className={`due-chip ${overdue ? 'overdue' : ''}`}>
      {overdue ? '⚠️' : '📅'} {formatDate(dueDate)}
      {overdue && ' · Overdue'}
    </span>
  );
}