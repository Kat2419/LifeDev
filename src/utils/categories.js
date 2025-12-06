export const CATEGORIES = [
  { id: 'trabajo', name: 'Trabajo', icon: '💼', color: '#3B82F6' },
  { id: 'estudio', name: 'Estudio', icon: '📚', color: '#8B5CF6' },
  { id: 'personal', name: 'Personal', icon: '🌱', color: '#10B981' },
  { id: 'salud', name: 'Salud', icon: '❤️', color: '#EF4444' },
  { id: 'hogar', name: 'Hogar', icon: '🏠', color: '#F59E0B' },
  { id: 'finanzas', name: 'Finanzas', icon: '💰', color: '#14B8A6' },
  { id: 'lectura', name: 'Lectura', icon: '📖', color: '#6366F1' },
  { id: 'proyectos', name: 'Proyectos', icon: '🚀', color: '#EC4899' }
];

export const STATUSES = [
  { id: 'pendiente', name: 'Pendiente', color: '#94A3B8' },
  { id: 'en-progreso', name: 'En Progreso', color: '#F59E0B' },
  { id: 'completa', name: 'Completa', color: '#10B981' }
];

export const PRIORITIES = [
  { id: 'alta', name: 'Alta', color: '#EF4444' },
  { id: 'media', name: 'Media', color: '#F59E0B' },
  { id: 'baja', name: 'Baja', color: '#10B981' }
];

export const getCategoryById = (id) => {
  return CATEGORIES.find(cat => cat.id === id);
};

export const getStatusById = (id) => {
  return STATUSES.find(status => status.id === id);
};

export const getPriorityById = (id) => {
  return PRIORITIES.find(priority => priority.id === id);
};
