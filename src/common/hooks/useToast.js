import { useState, useEffect } from 'react';

const listeners = new Set();

export const toastBus = {
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  show(message, type = 'success') {
    listeners.forEach((l) => l({ id: Math.random().toString(36).substr(2, 9), message, type }));
  }
};

export function useToast() {
  const showToast = (message, type = 'success') => {
    toastBus.show(message, type);
  };

  return { showToast };
}
