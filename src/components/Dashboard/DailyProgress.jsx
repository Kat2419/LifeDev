import { useTaskContext } from '../../context/TaskContext';
import { CATEGORIES } from '../../utils/categories';
import './DailyProgress.css';

const DailyProgress = () => {
  const { tasks, getDailyProgress, getTasksByCategory } = useTaskContext();
  const progress = getDailyProgress();
  const tasksByCategory = getTasksByCategory();

  const getTodayTasks = () => {
    const today = new Date().toDateString();
    return tasks.filter(task => {
      const taskDate = new Date(task.createdAt).toDateString();
      return taskDate === today;
    });
  };

  const todayTasks = getTodayTasks();
  const completedToday = todayTasks.filter(t => t.status === 'completa').length;
  const inProgressToday = todayTasks.filter(t => t.status === 'en-progreso').length;
  const pendingToday = todayTasks.filter(t => t.status === 'pendiente').length;

  return (
    <div className="dashboard-container">
      <h2>📊 Dashboard</h2>

      {progress === 100 && todayTasks.length > 0 && (
        <div className="celebration-modal">
          <div className="celebration-content">
            <div className="hello-kitty">🎀✨</div>
            <h1 className="celebration-title">¡FELICITACIONES! 🎉</h1>
            <p className="celebration-message">
              ¡Completaste todas tus tareas del día!
            </p>
            <div className="celebration-emoji">🌟 💖 ✨ 🎊 💕</div>
            <p className="celebration-subtitle">¡Eres increíble! Sigue así 💪</p>
          </div>
        </div>
      )}

      <div className="stats-grid">
        <div className="stat-card main-progress">
          <h3>Progreso del Día</h3>
          <div className="progress-circle">
            <svg viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#ff85c1"
                strokeWidth="8"
                strokeDasharray={`${progress * 2.83} 283`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="progress-text">
              <span className="progress-number">{progress}%</span>
              <span className="progress-label">Completado</span>
            </div>
          </div>
          <div className="progress-details">
            <div className="progress-item">
              <span className="dot completed"></span>
              <span>{completedToday} Completadas</span>
            </div>
            <div className="progress-item">
              <span className="dot in-progress"></span>
              <span>{inProgressToday} En Progreso</span>
            </div>
            <div className="progress-item">
              <span className="dot pending"></span>
              <span>{pendingToday} Pendientes</span>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <h3>Tareas por Categoría</h3>
          <div className="category-stats">
            {CATEGORIES.map(cat => {
              const count = tasksByCategory[cat.id] || 0;
              if (count === 0) return null;
              return (
                <div key={cat.id} className="category-stat-item">
                  <div className="category-info">
                    <span className="category-icon">{cat.icon}</span>
                    <span className="category-name">{cat.name}</span>
                  </div>
                  <div className="category-count" style={{ background: cat.color }}>
                    {count}
                  </div>
                </div>
              );
            })}
            {Object.keys(tasksByCategory).length === 0 && (
              <p className="no-data">No hay tareas registradas</p>
            )}
          </div>
        </div>

        <div className="stat-card">
          <h3>Resumen General</h3>
          <div className="summary-stats">
            <div className="summary-item">
              <span className="summary-number">{tasks.length}</span>
              <span className="summary-label">Total de Tareas</span>
            </div>
            <div className="summary-item">
              <span className="summary-number">{todayTasks.length}</span>
              <span className="summary-label">Tareas de Hoy</span>
            </div>
            <div className="summary-item">
              <span className="summary-number">
                {tasks.filter(t => t.status === 'completa').length}
              </span>
              <span className="summary-label">Total Completadas</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyProgress;
