import { useNavigate } from 'react-router-dom';
import '../styles/NotFound.css';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <div className="not-found-card">
        <span className="not-found-code">404</span>
        <h1 className="not-found-title">Page Not Found</h1>
        <p className="not-found-message">
          The page you are looking for does not exist, has been moved, or the
          URL may be incorrect.
        </p>

        <div className="not-found-actions">
          <button
            type="button"
            className="not-found-btn-primary"
            onClick={() => navigate('/', { replace: true })}
          >
            Go Back Home
          </button>

          <button
            type="button"
            className="not-found-btn-secondary"
            onClick={() => navigate(-1)}
          >
            Previous Page
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;