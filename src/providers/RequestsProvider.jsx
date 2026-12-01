import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { requestService, triggerNextFail } from '../services';

const RequestsContext = createContext(null);

export function useRequests() {
  const ctx = useContext(RequestsContext);
  if (!ctx) throw new Error('useRequests має використовуватися всередині RequestsProvider');
  return ctx;
}

export default function RequestsProvider({ children }) {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadRequests = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await requestService.getAll();
      setRequests(data);
    } catch (err) {
      setError(err.message || 'Помилка завантаження заявок');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  const addRequest = async (newData) => {
    const created = await requestService.create(newData);
    setRequests((prev) => [...prev, created]);
    return created;
  };

  const updateRequest = async (id, updatedData) => {
    const updated = await requestService.update(id, updatedData);
    setRequests((prev) => prev.map((item) => (item.id === id ? updated : item)));
    return updated;
  };

  const deleteRequest = async (id) => {
    await requestService.delete(id);
    setRequests((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <RequestsContext.Provider
      value={{
        requests,
        isLoading,
        error,
        addRequest,
        updateRequest,
        deleteRequest,
        refresh: loadRequests,
        triggerFail: triggerNextFail
      }}
    >
      {children}
    </RequestsContext.Provider>
  );
}