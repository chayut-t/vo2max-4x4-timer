'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  type WorkoutConfig,
  type Routine,
  DEFAULT_CONFIG,
  buildRoutine,
} from '../lib/routine';

const STORAGE_KEY = 'vo2timer_config';

export function useWorkoutConfig() {
  const [config, setConfig] = useState<WorkoutConfig>(DEFAULT_CONFIG);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setConfig({ ...DEFAULT_CONFIG, ...parsed });
      }
    } catch {
      // Invalid JSON, use defaults
    }
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  }, [config]);

  const resetConfig = useCallback(() => {
    setConfig(DEFAULT_CONFIG);
  }, []);

  const routine: Routine = useMemo(() => buildRoutine(config), [config]);

  return { config, setConfig, resetConfig, routine };
}
