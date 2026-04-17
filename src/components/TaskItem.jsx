import { Draggable } from '@hello-pangea/dnd';
import { motion } from 'framer-motion';
import PriorityBadge  from './PriorityBadge';
import DueDateChip    from './DueDateChip';
import ActionButtons  from './ActionButtons';

const itemVariants = {
  initial: { opacity: 0, y: -10, scale: 0.98 },
  animate: { opacity: 1, y: 0,   scale: 1,    transition: { duration: 0.2 } },
  exit:    { opacity: 0, x: -20, scale: 0.96, transition: { duration: 0.15 } },
};

export default function TaskItem({ task, index, onToggle, onEdit, onDelete }) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <motion.div
          ref={provided.innerRef}
          {...provided.draggableProps}
          variants={itemVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          layout
          className={[
            'task-item',
            task.completed ? 'completed' : '',
            task.priority  ? `priority-${task.priority}` : '',
            snapshot.isDragging ? 'dragging' : '',
          ].join(' ')}
        >
          <span
            className="drag-handle"
            {...provided.dragHandleProps}
            title="Drag to reorder"
          >
            ⠿
          </span>

          <button
            className={`task-checkbox ${task.completed ? 'checked' : ''}`}
            onClick={() => onToggle(task.id)}
            aria-label={task.completed ? 'Mark as pending' : 'Mark as complete'}
          >
            {task.completed && '✓'}
          </button>

          <div className="task-body">
            <p className="task-title">{task.title}</p>
            <div className="task-meta">
              <PriorityBadge priority={task.priority} />
              <DueDateChip   dueDate={task.dueDate} />
            </div>
          </div>

          <ActionButtons
            onEdit={() => onEdit(task)}
            onDelete={() => onDelete(task.id)}
          />
        </motion.div>
      )}
    </Draggable>
  );
}