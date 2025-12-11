import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RoadmapCard from './RoadmapCard';
import './RoadmapGrid.css';

function RoadmapGrid({ items }) {
  const [filter, setFilter] = useState('all');

  if (!items || items.length === 0) {
    return (
      <div className="empty-state">
        <p>Список пуст.</p>
      </div>
    );
  }

  const filteredItems = items.filter(item => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const counts = {
    all: items.length,
    'not-started': items.filter(i => i.status === 'not-started').length,
    'in-progress': items.filter(i => i.status === 'in-progress').length,
    'completed': items.filter(i => i.status === 'completed').length
  };

  return (
    <div className="roadmap-grid-container">
      <div className="grid-header">
        <h2 className="grid-title">Карта освоения</h2>
        
        <div className="filter-controls">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            📋 Все ({counts.all})
          </button>
          <button 
            className={`filter-btn ${filter === 'not-started' ? 'active' : ''}`}
            onClick={() => setFilter('not-started')}
          >
            ⭕ Не начато ({counts['not-started']})
          </button>
          <button 
            className={`filter-btn ${filter === 'in-progress' ? 'active' : ''}`}
            onClick={() => setFilter('in-progress')}
          >
            ⏳ В работе ({counts['in-progress']})
          </button>
          <button 
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            ✅ Выполнено ({counts['completed']})
          </button>
        </div>
      </div>

      <div className="roadmap-grid">
        {filteredItems.map((item) => (
          <Link 
            key={item.id} 
            to={`/item/${item.id}`} 
            className="card-link"
          >
            <RoadmapCard item={item} />
          </Link>
        ))}
      </div>
      
      {filteredItems.length === 0 && (
        <div className="empty-filter-state">
          <p>В этой категории пока нет задач</p>
        </div>
      )}
    </div>
  );
}

export default RoadmapGrid;
