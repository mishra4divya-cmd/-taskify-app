import { useState, useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { filterTasks }     from './utils/taskUtils';
import Navbar      from './components/Navbar';
import TaskForm    from './components/TaskForm';
import SearchBar   from './components/SearchBar';
import FilterBar   from './components/FilterBar';
import TaskList    from './components/TaskList';
import StatsBar    from './components/StatsBar';

export default function App() {
  const [tasks,    setTasks]    = useLocalStorage('taskflow-tasks',    []);
  const [darkMode, setDarkMode] = useLocalStorage('taskflow-darkmode', false);
  const [searchQuery,  setSearchQuery]  = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [editingTask,  setEditingTask]  = useState(null);

  // Apply theme on load
  useState(() => {
    if (darkMode) document.documentElement.setAttribute('data-theme', 'dark');
  });

  const handleToggleDark = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : '');
  };

  const handleSubmit = (task) => {
    setTasks(prev =>
      editingTask
        ? prev.map(t => t.id === task.id ? task : t)
        : [task, ...prev]
    );
    setEditingTask(null);
  };

  const handleToggle = (id) =>
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );

  const handleDelete = (id) =>
    setTasks(prev => prev.filter(t => t.id !== id));

  const handleEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReorder = (fromIndex, toIndex) => {
    setTasks(prev => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const visibleTasks = useMemo(
    () => filterTasks(tasks, activeFilter, searchQuery),
    [tasks, activeFilter, searchQuery]
  );

  return (
    <>
      <Navbar darkMode={darkMode} onToggleDark={handleToggleDark} />
      <div className="app-wrapper">
        <div className="hero">
        <h1><span>Stay focused.</span><br />Get things done.</h1>
        <p>Taskify helps you organize tasks, set priorities, and hit your goals every single day.</p>
       </div>
        <main className="main-content">
          <TaskForm
            onSubmit={handleSubmit}
            editingTask={editingTask}
            onCancelEdit={() => setEditingTask(null)}
          />
          <StatsBar tasks={tasks} />
          <div className="controls-bar">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
          </div>
          <div className="task-list-header">
            <h3>
              {activeFilter === 'all' ? 'All Tasks' :
               activeFilter === 'completed' ? 'Completed' : 'Pending'
              } ({visibleTasks.length})
            </h3>
          </div>
          <TaskList
            tasks={visibleTasks}
            onToggle={handleToggle}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onReorder={handleReorder}
          />
        </main>
      </div>
    </>
  );
}