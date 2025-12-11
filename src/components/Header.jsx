import { Link } from 'react-router-dom';
import './Header.css';

function Header({ roadmap, progress, onFileLoad, onExport, error }) {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <h1>🚀 Трекер технологий</h1>
        </Link>
        
        {roadmap && (
          <div className="roadmap-info">
            <h2>{roadmap.title}</h2>
            <p className="roadmap-description">{roadmap.description}</p>
          </div>
        )}

        <div className="header-actions">
          {roadmap && (
            <>
              <div className="progress-container">
                <div className="progress-label">Прогресс: {progress}%</div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
              <button onClick={onExport} className="export-btn">
                📥 Экспорт
              </button>
            </>
          )}
          
          <label className="file-input-label">
            <input
              type="file"
              accept=".json"
              onChange={onFileLoad}
              style={{ display: 'none' }}
            />
            <span>{roadmap ? '🔄 Загрузить новую' : '📂 Загрузить карту'}</span>
          </label>
        </div>
      </div>
      
      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}
    </header>
  );
}

export default Header;

