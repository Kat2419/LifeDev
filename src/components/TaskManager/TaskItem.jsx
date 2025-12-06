import { useState } from 'react';
import { useTaskContext } from '../../context/TaskContext';
import { getCategoryById, getStatusById, getPriorityById } from '../../utils/categories';
import TaskForm from './TaskForm';
import ConfirmDialog from '../Common/ConfirmDialog';
import './TaskItem.css';

const TaskItem = ({ task }) => {
  const { updateTask, deleteTask } = useTaskContext();
  const [isEditing, setIsEditing] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const category = getCategoryById(task.category);
  const status = getStatusById(task.status);
  const priority = getPriorityById(task.priority);

  const handleStatusChange = () => {
    const statusFlow = {
      'pendiente': 'en-progreso',
      'en-progreso': 'completa',
      'completa': 'pendiente'
    };
    updateTask(task.id, { status: statusFlow[task.status] });
  };

  const handleDelete = () => {
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    deleteTask(task.id);
    setShowConfirm(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <>
      <div className={`task-item ${task.status}`}>
        <div className="task-item-header">
          <div className="task-checkbox">
            <button
              className={`status-btn status-${task.status}`}
              onClick={handleStatusChange}
              title="Cambiar estado"
            >
              {task.status === 'completa' ? '✓' : task.status === 'en-progreso' ? '○' : ''}
            </button>
          </div>

          <div className="task-info" onClick={() => setShowDetails(!showDetails)}>
            <h3 className={task.status === 'completa' ? 'completed' : ''}>
              {task.title}
            </h3>
            <div className="task-meta">
              <span className="task-category" style={{ background: category.color }}>
                {category.icon} {category.name}
              </span>
              <span className="task-priority" style={{ background: priority.color }}>
                {priority.name}
              </span>
              <span className="task-status" style={{ background: status.color }}>
                {status.name}
              </span>
            </div>
          </div>

          <div className="task-actions">
            <button
              className="btn-icon"
              onClick={() => setIsEditing(true)}
              title="Editar"
            >
              ✏️
            </button>
            <button
              className="btn-icon btn-delete"
              onClick={handleDelete}
              title="Eliminar"
            >
              🗑️
            </button>
          </div>
        </div>

        {showDetails && (
          <div className="task-details">
            {task.description && (
              <p className="task-description">{task.description}</p>
            )}
            <div className="task-dates">
              <small>Creada: {formatDate(task.createdAt)}</small>
              {task.completedAt && (
                <small>Completada: {formatDate(task.completedAt)}</small>
              )}
            </div>
          </div>
        )}
      </div>

      {isEditing && (
        <TaskForm
          editTask={task}
          onClose={() => setIsEditing(false)}
        />
      )}

      <ConfirmDialog
        isOpen={showConfirm}
        title="Eliminar tarea"
        message="¿Estás seguro de que deseas eliminar esta tarea? Esta acción no se puede deshacer."
        onConfirm={confirmDelete}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  );
};

export default TaskItem;
