import { useState, useEffect, useCallback } from 'react';
import { fetchRequests } from './api/requests';
import type { Request } from './types';
import RequestForm from './components/RequestForm/RequestForm';
import RequestList from './components/RequestList/RequestList';
import './App.css';

function App(): React.JSX.Element {
  const [requests, setRequests] = useState<Request[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const loadRequests = useCallback(async (): Promise<void> => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await fetchRequests();
      setRequests(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Неизвестная ошибка';
      setError(message);
      setRequests([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRequests();
  }, [loadRequests]);

  function handleFormSubmitted(): void {
    void loadRequests();
  }

  const filteredRequests = requests.filter((req) =>
    req.equipmentName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Учёт заявок на обслуживание</h1>
      </header>
      <main className="app-main">
        <div className="app-sidebar">
          <RequestForm onSubmitted={handleFormSubmitted} />
        </div>
        <div className="app-content">
          <RequestList
            requests={filteredRequests}
            allRequests={requests}
            isLoading={isLoading}
            error={error}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
