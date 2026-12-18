import type { Request } from '../../types';
import './RequestList.css';

interface RequestListProps {
  requests: Request[];
  allRequests: Request[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const PRIORITY_LABELS: Record<Request['priority'], string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
  critical: 'Критический',
};

const PRIORITY_COLORS: Record<Request['priority'], string> = {
  low: '#22c55e',
  medium: '#f59e0b',
  high: '#f97316',
  critical: '#dc2626',
};

const STATUS_LABELS: Record<Request['status'], string> = {
  open: 'Открыта',
  in_progress: 'В работе',
  completed: 'Завершена',
  closed: 'Закрыта',
};

function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function RequestList({
                       requests,
                       allRequests,
                       isLoading,
                       error,
                       searchQuery,
                       onSearchChange
                     }: RequestListProps): React.JSX.Element {
  if (isLoading) {
    return (
      <div className="request-list">
        <div className="loading">Загрузка заявок...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="request-list">
        <div className="error">Ошибка: {error}</div>
      </div>
    );
  }

  if (requests.length === 0) {
    if (isLoading) {
      return (
        <div className="request-list">
          <div className="loading">Загрузка заявок...</div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="request-list">
          <div className="error">Ошибка: {error}</div>
        </div>
      );
    }

    if (allRequests.length === 0) {
      return (
        <div className="request-list">
          <div className="empty">Заявок пока нет. Создайте первую!</div>
        </div>
      );
    }

    return (
      <div className="request-list">
        <h2>Заявки (0)</h2>
        <div className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Поиск по названию оборудования..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <div className="not-found">Заявки не найдены</div>
      </div>
    );
  }

  return (
    <div className="request-list">
      <h2>Заявки ({requests.length})</h2>
      <div className="search-bar">
        <input
          type="text"
          className="search-input"
          placeholder="Поиск по названию оборудования..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="requests-grid">
        {requests.map((req) => (
          <div key={req.id} className="request-card">
            <div className="card-header">
              <h3 className="card-title">{req.equipmentName}</h3>
              <span
                className="priority-badge"
                style={{ backgroundColor: PRIORITY_COLORS[req.priority] }}
              >
                {PRIORITY_LABELS[req.priority]}
              </span>
            </div>
            <p className="card-type">{req.equipmentType}</p>
            <p className="card-description">{req.description}</p>
            <div className="card-footer">
              <span className="status-badge">{STATUS_LABELS[req.status]}</span>
              <span className="card-date">{formatDate(req.createdAt)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RequestList;
