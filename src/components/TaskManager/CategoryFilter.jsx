import { useTaskContext } from '../../context/TaskContext';
import { CATEGORIES, STATUSES } from '../../utils/categories';
import './CategoryFilter.css';

const CategoryFilter = () => {
  const { filter, setFilter } = useTaskContext();

  const handleCategoryChange = (categoryId) => {
    setFilter(prev => ({ ...prev, category: categoryId }));
  };

  const handleStatusChange = (statusId) => {
    setFilter(prev => ({ ...prev, status: statusId }));
  };

  return (
    <div className="filter-container">
      <div className="filter-section">
        <h3>Filtrar por Categoría</h3>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter.category === 'all' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('all')}
          >
            📋 Todas
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              className={`filter-btn ${filter.category === cat.id ? 'active' : ''}`}
              onClick={() => handleCategoryChange(cat.id)}
              style={{
                borderColor: filter.category === cat.id ? cat.color : 'transparent',
                color: filter.category === cat.id ? cat.color : 'inherit'
              }}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h3>Filtrar por Estado</h3>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter.status === 'all' ? 'active' : ''}`}
            onClick={() => handleStatusChange('all')}
          >
            Todos
          </button>
          {STATUSES.map(status => (
            <button
              key={status.id}
              className={`filter-btn ${filter.status === status.id ? 'active' : ''}`}
              onClick={() => handleStatusChange(status.id)}
              style={{
                borderColor: filter.status === status.id ? status.color : 'transparent',
                color: filter.status === status.id ? status.color : 'inherit'
              }}
            >
              {status.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;
