import { useState, useEffect, useCallback } from 'react';
import type { HarmonyRule } from '../utils/colorUtils';

export interface PaletteRecord {
  id: string;
  mainColor: string;
  rule: HarmonyRule;
  timestamp: number;
}

const HISTORY_KEY = 'picolor_history';
const FAVORITES_KEY = 'picolor_favorites';
const MAX_HISTORY = 10;

export function usePaletteStorage(currentMainColor: string, currentRule: HarmonyRule) {
  const [history, setHistory] = useState<PaletteRecord[]>(() => {
    try {
      const stored = localStorage.getItem(HISTORY_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState<PaletteRecord[]>(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Save history on debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setHistory((prev) => {
        // Prevent strictly identical consecutive saves into history
        if (prev.length > 0 && prev[0].mainColor.toLowerCase() === currentMainColor.toLowerCase() && prev[0].rule === currentRule) {
          return prev;
        }

        const newRecord: PaletteRecord = {
          id: crypto.randomUUID(),
          mainColor: currentMainColor,
          rule: currentRule,
          timestamp: Date.now(),
        };

        const updatedHistory = [newRecord, ...prev].slice(0, MAX_HISTORY);
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
        return updatedHistory;
      });
    }, 1000); // 1-second debounce after user stops moving mouse

    return () => clearTimeout(timer);
  }, [currentMainColor, currentRule]);

  // Check if current is favorited
  const isFavorite = favorites.some((f) => f.mainColor.toLowerCase() === currentMainColor.toLowerCase() && f.rule === currentRule);

  const toggleFavorite = useCallback(() => {
    setFavorites((prev) => {
      let updated: PaletteRecord[];
      const exists = prev.some((f) => f.mainColor.toLowerCase() === currentMainColor.toLowerCase() && f.rule === currentRule);
      
      if (exists) {
        // Remove
        updated = prev.filter((f) => !(f.mainColor.toLowerCase() === currentMainColor.toLowerCase() && f.rule === currentRule));
      } else {
        // Add
        const newRecord: PaletteRecord = {
          id: crypto.randomUUID(),
          mainColor: currentMainColor,
          rule: currentRule,
          timestamp: Date.now(),
        };
        updated = [newRecord, ...prev];
      }
      
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      return updated;
    });
  }, [currentMainColor, currentRule]);

  const removeFavorite = useCallback((id: string) => {
     setFavorites((prev) => {
         const updated = prev.filter(f => f.id !== id);
         localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
         return updated;
     });
  }, []);

  return { history, favorites, isFavorite, toggleFavorite, removeFavorite };
}
