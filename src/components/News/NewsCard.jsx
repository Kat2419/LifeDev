import './NewsCard.css';

const NewsCard = ({ article }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <article className="news-card">
      {article.urlToImage && (
        <div className="news-image">
          <img src={article.urlToImage} alt={article.title} />
        </div>
      )}
      <div className="news-content">
        <div className="news-meta">
          <span className="news-source">{article.source.name}</span>
          <span className="news-date">{formatDate(article.publishedAt)}</span>
        </div>
        <h3 className="news-title">{article.title}</h3>
        {article.description && (
          <p className="news-description">{article.description}</p>
        )}
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="news-link"
        >
          Leer más →
        </a>
      </div>
    </article>
  );
};

export default NewsCard;
