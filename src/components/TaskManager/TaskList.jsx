import { useState } from 'react';
import { useTaskContext } from '../../context/TaskContext';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
import CategoryFilter from './CategoryFilter';
import './TaskList.css';

const TaskList = () => {
  const { getFilteredTasks } = useTaskContext();
  const [showForm, setShowForm] = useState(false);
  const filteredTasks = getFilteredTasks();

  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <h1>📋 Mis Tareas</h1>
        <button className="btn-add-task" onClick={() => setShowForm(true)}>
          + Nueva Tarea
        </button>
      </div>

      <CategoryFilter />

      <div className="tasks-container">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>No hay tareas</h3>
            <p>Agrega una nueva tarea para comenzar</p>
          </div>
        ) : (
          <div className="tasks-list">
            {filteredTasks.map(task => (
              <TaskItem key={task.id} task={task} />
            ))}
          </div>
        )}
      </div>

      {showForm && <TaskForm onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default TaskList;
