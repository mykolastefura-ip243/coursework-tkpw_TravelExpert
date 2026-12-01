import { createContext, useContext, useState, useEffect } from 'react';

const WISHLIST_KEY = 'tourism_expert_wishlist_v1';
const ToursMetaContext = createContext(null);

export function useToursMeta() {
  const ctx = useContext(ToursMetaContext);
  if (!ctx) throw new Error('useToursMeta має використовуватися всередині ToursMetaProvider');
  return ctx;
}

export default function ToursMetaProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [compareIds, setCompareIds] = useState([]);

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (tourId) => {
    setWishlist((prev) =>
      prev.includes(tourId) ? prev.filter((id) => id !== tourId) : [...prev, tourId]
    );
  };

  const isWishlisted = (tourId) => wishlist.includes(tourId);

  const toggleCompare = (tourId) => {
    setCompareIds((prev) => {
      if (prev.includes(tourId)) {
        return prev.filter((id) => id !== tourId);
      }
      if (prev.length >= 3) {
        alert('Одночасно можна порівняти не більше 3 туристичних пакетів.');
        return prev;
      }
      return [...prev, tourId];
    });
  };

  const isCompared = (tourId) => compareIds.includes(tourId);
  const clearCompare = () => setCompareIds([]);

  return (
    <ToursMetaContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isWishlisted,
        compareIds,
        toggleCompare,
        isCompared,
        clearCompare
      }}
    >
      {children}
    </ToursMetaContext.Provider>
  );
}