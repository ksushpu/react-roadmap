import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import RoadmapGrid from './components/RoadmapGrid';
import RoadmapDetail from './components/RoadmapDetail';
import './App.css';

function App() {
  const [roadmap, setRoadmap] = useState(null);
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);

  // Загрузка данных из localStorage при монтировании
  useEffect(() => {
    const savedRoadmap = localStorage.getItem('roadmap');
    const savedItems = localStorage.getItem('roadmapItems');
    
    if (savedRoadmap && savedItems) {
      try {
        setRoadmap(JSON.parse(savedRoadmap));
        setItems(JSON.parse(savedItems));
      } catch (e) {
        console.error('Ошибка загрузки из localStorage:', e);
      }
    }
  }, []);

  // Сохранение в localStorage при изменении данных
  useEffect(() => {
    if (roadmap) {
      localStorage.setItem('roadmap', JSON.stringify(roadmap));
    }
  }, [roadmap]);

  useEffect(() => {
    if (items.length > 0) {
      localStorage.setItem('roadmapItems', JSON.stringify(items));
    }
  }, [items]);

  // Загрузка JSON-файла
  const handleFileLoad = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        
        // Валидация структуры файла
        if (!data.title || !data.description || !Array.isArray(data.items)) {
          throw new Error('Неверный формат файла. Ожидается объект с полями: title, description, items');
        }

        setRoadmap({
          title: data.title,
          description: data.description
        });

        // Инициализация пунктов, сохраняя пользовательские данные если они есть
        const initializedItems = data.items.map(item => ({
          id: item.id || `item-${Date.now()}-${Math.random()}`,
          title: item.title || '',
          description: item.description || '',
          links: item.links || [],
          status: item.status || 'not-started', // Сохраняем статус если есть
          notes: item.notes || '', // Сохраняем заметки если есть
          targetDate: item.targetDate || null // Сохраняем дату если есть
        }));

        setItems(initializedItems);
        setError(null);
      } catch (err) {
        setError(`Ошибка загрузки файла: ${err.message}`);
        console.error('Ошибка парсинга JSON:', err);
      }
    };
    reader.onerror = () => {
      setError('Ошибка чтения файла');
    };
    reader.readAsText(file);
    
    // Сброс input для возможности повторной загрузки того же файла
    event.target.value = '';
  };

  // Экспорт текущего состояния
  const handleExport = () => {
    if (!roadmap || items.length === 0) {
      alert('Нет данных для экспорта. Сначала загрузите дорожную карту.');
      return;
    }

    const exportData = {
      ...roadmap,
      items: items.map(item => ({
        id: item.id,
        title: item.title,
        description: item.description,
        links: item.links,
        status: item.status,
        notes: item.notes,
        targetDate: item.targetDate
      }))
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${roadmap.title.replace(/\s+/g, '_')}_export_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Обновление пункта
  const updateItem = (itemId, updates) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId ? { ...item, ...updates } : item
      )
    );
  };

  // Получение пункта по ID
  const getItemById = (itemId) => {
    return items.find(item => item.id === itemId);
  };

  // Расчет прогресса
  const calculateProgress = () => {
    if (items.length === 0) return 0;
    const completed = items.filter(item => item.status === 'completed').length;
    return Math.round((completed / items.length) * 100);
  };

  return (
    <Router>
      <div className="app">
        <Header
          roadmap={roadmap}
          progress={calculateProgress()}
          onFileLoad={handleFileLoad}
          onExport={handleExport}
          error={error}
        />
        
        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                roadmap ? (
                  <RoadmapGrid items={items} />
                ) : (
                  <div className="welcome-screen">
                    <h2>Добро пожаловать в Персональный трекер освоения технологий</h2>
                    <p>Используйте кнопку "Загрузить карту" в шапке приложения, чтобы начать работу</p>
                  </div>
                )
              }
            />
            <Route
              path="/item/:itemId"
              element={
                roadmap ? (
                  <RoadmapDetail
                    getItem={getItemById}
                    updateItem={updateItem}
                  />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
