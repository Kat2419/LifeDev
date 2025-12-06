import { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { loadTasks, saveTasks } from '../utils/localStorage';

const TaskContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => loadTasks());
  const [filter, setFilter] = useState({ category: 'all', status: 'all' });

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (taskData) => {
    const newTask = {
      id: uuidv4(),
      ...taskData,
      createdAt: new Date().toISOString(),
      completedAt: null
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (id, updates) => {
    setTasks(prev => prev.map(task => {
      if (task.id === id) {
        const updatedTask = { ...task, ...updates };
        if (updates.status === 'completa' && !task.completedAt) {
          updatedTask.completedAt = new Date().toISOString();
        }
        if (updates.status !== 'completa') {
          updatedTask.completedAt = null;
        }
        return updatedTask;
      }
      return task;
    }));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const getFilteredTasks = () => {
    return tasks.filter(task => {
      const categoryMatch = filter.category === 'all' || task.category === filter.category;
      const statusMatch = filter.status === 'all' || task.status === filter.status;
      return categoryMatch && statusMatch;
    });
  };

  const getDailyProgress = () => {
    const today = new Date().toDateString();
    const todayTasks = tasks.filter(task => {
      const taskDate = new Date(task.createdAt).toDateString();
      return taskDate === today;
    });

    if (todayTasks.length === 0) return 0;

    const completedTasks = todayTasks.filter(task => task.status === 'completa').length;
    return Math.round((completedTasks / todayTasks.length) * 100);
  };

  const getTasksByCategory = () => {
    const categoryCount = {};
    tasks.forEach(task => {
      categoryCount[task.category] = (categoryCount[task.category] || 0) + 1;
    });
    return categoryCount;
  };

  const value = {
    tasks,
    filter,
    setFilter,
    addTask,
    updateTask,
    deleteTask,
    getFilteredTasks,
    getDailyProgress,
    getTasksByCategory
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
