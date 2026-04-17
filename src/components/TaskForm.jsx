import { useState, useEffect } from 'react';
import { createTask } from '../utils/taskUtils';

export default function TaskForm({ onSubmit, editingTask, onCancelEdit }) {
  const [title,    setTitle]    = useState('');
  const [priority, setPriority] = useState('');
  const [dueDate,  setDueDate]  = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setPriority(editingTask.priority || '');
      setDueDate(editingTask.dueDate   || '');
    } else {
      setTitle(''); setPriority(''); setDueDate('');
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (editingTask) {
      onSubmit({ ...editingTask, title, priority, dueDate });
    } else {
      onSubmit(createTask({ title, priority, dueDate }));
    }
    setTitle(''); setPriority(''); setDueDate('');
  };

  return (
    <div className="task-form-card glass-card">
      <h2>{editingTask ? '✏️ Editing Task' : '➕ New Task'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-title-row">
          <div className="form-group">
            <label htmlFor="task-title">Task title *</label>
            <input
              id="task-title"
              className="form-input"
              type="text"
              placeholder="What needs to be done?"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
              autoComplete="off"
            />
          </div>
        </div>
        <div className="form-bottom-row">
          <div className="form-group">
            <label htmlFor="task-priority">Priority</label>
            <select
              id="task-priority"
              className="form-select"
              value={priority}
              onChange={e => setPriority(e.target.value)}
            >
              <option value="">No priority</option>
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="task-due">Due date</label>
            <input
              id="task-due"
              className="form-input"
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary">
            {editingTask ? 'Update' : 'Add Task'}
          </button>
        </div>
        {editingTask && (
          <button
            type="button"
            className="btn-cancel"
            onClick={onCancelEdit}
          >
            Cancel editing
          </button>
        )}
      </form>
    </div>
  );
}