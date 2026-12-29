import React, { createContext, useContext, useState, useEffect } from 'react';

const BusyContext = createContext({
  isBusy: false,
  setBusy: () => {},
});

export function BusyProvider({ children }) {
  const [busyCount, setBusyCount] = useState(0);
  const isBusy = busyCount > 0;

  const setBusy = (active) => {
    setBusyCount((prev) => Math.max(0, prev + (active ? 1 : -1)));
  };

  useEffect(() => {
    if (!isBusy) return;
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isBusy]);

  return (
    <BusyContext.Provider value={{ isBusy, setBusy }}>
      {children}
    </BusyContext.Provider>
  );
}

export const useBusy = () => useContext(BusyContext);

export function useBusyLock(active) {
  const { setBusy } = useBusy();
  useEffect(() => {
    if (!active) return;
    setBusy(true);
    return () => setBusy(false);
  }, [active]);
}
