import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './RoadmapDetail.css';

function RoadmapDetail({ getItem, updateItem }) {
  const { itemId } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const foundItem = getItem(itemId);
    if (foundItem) {
      setItem(foundItem);
    } else {
      // If item not found, could redirect or show error
      // navigate('/');
    }
  }, [itemId, getItem, navigate]);

  if (!item) {
    return (
      <div className="error-state">
        <p>Пункт не найден</p>
        <Link to="/" className="back-link">Вернуться на главную</Link>
      </div>
    );
  }

  const handleStatusChange = (newStatus) => {
    updateItem(item.id, { status: newStatus });
    setItem(prev => ({ ...prev, status: newStatus }));
  };

  const handleNotesChange = (e) => {
    const newNotes = e.target.value;
    updateItem(item.id, { notes: newNotes });
    setItem(prev => ({ ...prev, notes: newNotes }));
  };

  const handleDateChange = (e) => {
    const newDate = e.target.value;
    updateItem(item.id, { targetDate: newDate });
    setItem(prev => ({ ...prev, targetDate: newDate }));
  };

  return (
    <div className="detail-container">
      <div className="detail-header">
        <Link to="/" className="back-button">
          ← Назад к карте
        </Link>
      </div>

      <div className="detail-content">
        <h1 className="detail-title">{item.title}</h1>

        <div className="detail-section">
          <h2>Статус и планирование</h2>
          
          <div className="status-controls">
            <button 
              className={`status-btn ${item.status === 'not-started' ? 'active status-not-started' : ''}`}
              onClick={() => handleStatusChange('not-started')}
            >
              Не начат
            </button>
            <button 
              className={`status-btn ${item.status === 'in-progress' ? 'active status-in-progress' : ''}`}
              onClick={() => handleStatusChange('in-progress')}
            >
              В работе
            </button>
            <button 
              className={`status-btn ${item.status === 'completed' ? 'active status-completed' : ''}`}
              onClick={() => handleStatusChange('completed')}
            >
              Выполнено
            </button>
          </div>

          <label className="date-label">
            Целевая дата завершения:
            <input 
              type="date" 
              className="date-input"
              value={item.targetDate || ''}
              onChange={handleDateChange}
            />
            {item.targetDate && (
              <div className="date-info">
                Дедлайн: {new Date(item.targetDate).toLocaleDateString()}
              </div>
            )}
          </label>
        </div>

        <div className="detail-section">
          <h2>Описание</h2>
          <p className="detail-description">{item.description}</p>
        </div>

        {item.links && item.links.length > 0 && (
          <div className="detail-section">
            <h2>Полезные ссылки</h2>
            <ul className="links-list">
              {item.links.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.url || link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="external-link"
                  >
                    🔗 {link.title || link.url || link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="detail-section">
          <h2>Мои заметки</h2>
          <textarea
            className="notes-textarea"
            rows="6"
            placeholder="Здесь можно писать конспекты, сохранять команды и мысли..."
            value={item.notes || ''}
            onChange={handleNotesChange}
          />
          <div className="notes-hint">
            {item.notes ? `Сохранено (${item.notes.length} символов)` : 'Заметки сохраняются автоматически'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoadmapDetail;

