import React from 'react';
import './RoadmapCard.css';

const getStatusLabel = (status) => {
  switch (status) {
    case 'not-started': return 'Не начат';
    case 'in-progress': return 'В работе';
    case 'completed': return 'Выполнено';
    default: return 'Не начат';
  }
};

function RoadmapCard({ item }) {
  const statusClass = item.status || 'not-started';

  return (
    <div className={`roadmap-card status-${statusClass}`}>
      <div className="card-header">
        <span className="status-badge">
          {getStatusLabel(statusClass)}
        </span>
      </div>
      
      <div className="card-body">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-description">{item.description}</p>
        
        {(item.links?.length > 0 || item.notes) && (
          <div className="card-links">
            {item.links?.length > 0 && (
              <span className="links-count">
                🔗 {item.links.length} {item.links.length === 1 ? 'ссылка' : 'ссылки'}
              </span>
            )}
            {item.notes && (
              <div className="card-notes-indicator">
                📝 Есть заметка
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default RoadmapCard;

