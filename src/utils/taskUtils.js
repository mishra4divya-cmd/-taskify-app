import { format, isPast, isToday } from 'date-fns';

export const generateId = () =>
  `task_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;

export const formatDate = (dateStr) => {
  if (!dateStr) return null;
  try {
    return format(new Date(dateStr + 'T00:00:00'), 'MMM d, yyyy');
  } catch { return null; }
};

export const isOverdue = (dateStr) => {
  if (!dateStr) return false;
  const d = new Date(dateStr + 'T00:00:00');
  return isPast(d) && !isToday(d);
};

export const filterTasks = (tasks, filter, searchQuery) => {
  return tasks
    .filter(task => {
      if (filter === 'completed') return task.completed;
      if (filter === 'pending')   return !task.completed;
      return true;
    })
    .filter(task => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return task.title.toLowerCase().includes(q);
    });
};

export const createTask = ({ title, priority, dueDate }) => ({
  id:        generateId(),
  title:     title.trim(),
  priority:  priority || '',
  dueDate:   dueDate  || '',
  completed: false,
  createdAt: new Date().toISOString(),
});