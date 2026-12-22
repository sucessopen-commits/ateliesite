import { useSyncExternalStore } from 'react';

const KEY = 'atelie-favoritos';
const listeners = new Set<() => void>();

function read(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(value) ? value.filter((v) => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

let ids = read();

export function toggleFavorite(id: string) {
  ids = ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id];
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    // navegação privada: mantém só enquanto a página estiver aberta
  }
  listeners.forEach((listener) => listener());
}

export function useFavorites() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => ids,
  );
}
