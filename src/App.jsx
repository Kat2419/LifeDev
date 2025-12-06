import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import TaskList from './components/TaskManager/TaskList';
import DailyProgress from './components/Dashboard/DailyProgress';
import NewsFeed from './components/News/NewsFeed';
import './App.css';

function MainApp() {
  const [activeTab, setActiveTab] = useState('tasks');
  const [showRegister, setShowRegister] = useState(false);
  const { user, logout, loading } = useAuth();

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner">Cargando...</div>
      </div>
    );
  }

  // Si no hay usuario autenticado, mostrar login/registro
  if (!user) {
    return showRegister ? (
      <Register onSwitchToLogin={() => setShowRegister(false)} />
    ) : (
      <Login onSwitchToRegister={() => setShowRegister(true)} />
    );
  }

  // Usuario autenticado, mostrar la aplicación
  return (
    <TaskProvider>
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <h1 className="app-title">🌟 LifeDev</h1>
            <p className="app-subtitle">Agenda híbrida para desarrolladores</p>
          </div>
          <div className="user-section">
            <span className="welcome-text">Hola, {user.username}</span>
            <button onClick={logout} className="logout-btn">
              Cerrar Sesión
            </button>
          </div>
        </header>

        <nav className="app-nav">
          <button
            className={`nav-btn ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            📋 Mis Tareas
          </button>
          <button
            className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`nav-btn ${activeTab === 'news' ? 'active' : ''}`}
            onClick={() => setActiveTab('news')}
          >
            📰 Noticias
          </button>
        </nav>

        <main className="app-main">
          {activeTab === 'tasks' && <TaskList />}
          {activeTab === 'dashboard' && <DailyProgress />}
          {activeTab === 'news' && <NewsFeed />}
        </main>

        <footer className="app-footer">
          <p>LifeDev © 2025 - Combina tu desarrollo profesional y personal</p>
        </footer>
      </div>
    </TaskProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;
