import { useContext } from 'react';
import { CivicStoreContext } from '@/hooks/civicContext';

export function useCivicStore() {
  const ctx = useContext(CivicStoreContext);
  if (!ctx) {
    throw new Error('useCivicStore must be used inside CivicStoreProvider');
  }
  return ctx;
}
