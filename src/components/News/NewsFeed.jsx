import { useState, useEffect } from 'react';
import { fetchTechNews } from '../../services/newsApi';
import NewsCard from './NewsCard';
import './NewsFeed.css';

const NewsFeed = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    setLoading(true);
    setError(null);
    try {
      const articles = await fetchTechNews('(software OR "inteligencia artificial" OR JavaScript OR Python OR React OR "desarrollo web" OR API OR blockchain OR ciberseguridad OR "aplicación móvil") AND (tecnología OR desarrollo)', 12);
      setNews(articles);
    } catch (err) {
      setError('Error al cargar las noticias');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="news-feed-container">
      <div className="news-header">
        <h2>📰 Noticias de Tecnología</h2>
        <button className="btn-refresh" onClick={loadNews} disabled={loading}>
          🔄 Actualizar
        </button>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Cargando noticias...</p>
        </div>
      )}

      {error && (
        <div className="error-state">
          <p>{error}</p>
          <p className="error-hint">
            Asegúrate de configurar tu API key en el archivo .env
            <br />
            <code>VITE_NEWS_API_KEY=tu_api_key</code>
          </p>
          <button className="btn-retry" onClick={loadNews}>
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && news.length === 0 && (
        <div className="empty-news">
          <p>No se encontraron noticias</p>
        </div>
      )}

      {!loading && !error && news.length > 0 && (
        <div className="news-grid">
          {news.map((article, index) => (
            <NewsCard key={index} article={article} />
          ))}
        </div>
      )}
    </div>
  );
};

export default NewsFeed;
