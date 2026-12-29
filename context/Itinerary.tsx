import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

interface ItineraryState {
  /** Ids dos parques que o visitante separou para o roteiro. */
  selected: string[];
  toggle: (id: string) => void;
  clear: () => void;
}

const ItineraryContext = createContext<ItineraryState>({ selected: [], toggle: () => {}, clear: () => {} });

export const ItineraryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = useCallback((id: string) => {
    setSelected((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));
  }, []);
  const clear = useCallback(() => setSelected([]), []);

  const value = useMemo(() => ({ selected, toggle, clear }), [selected, toggle, clear]);
  return <ItineraryContext.Provider value={value}>{children}</ItineraryContext.Provider>;
};

export const useItinerary = () => useContext(ItineraryContext);
